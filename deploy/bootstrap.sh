#!/usr/bin/env bash
# deploy/bootstrap.sh
#
# One-time setup for a fresh Ubuntu 22.04/24.04 DigitalOcean droplet.
# Hardens the box, installs Docker + Compose + Nginx + Certbot, creates a
# deploy user, and clones the app repo.
#
# Run as root the first time:
#   ssh root@68.183.97.240
#   curl -fsSL https://raw.githubusercontent.com/dipneupane/Fns-web/main/deploy/bootstrap.sh -o bootstrap.sh
#   chmod +x bootstrap.sh
#   ./bootstrap.sh
#
# Or, if you've SCP'd it:
#   scp deploy/bootstrap.sh root@68.183.97.240:/root/
#   ssh root@68.183.97.240 'bash /root/bootstrap.sh'

set -euo pipefail

# ============================================================
# CONFIG — edit these if your details change
# ============================================================
DEPLOY_USER="deploy"
APP_DIR="/srv/fns-web"
REPO_URL="https://github.com/Absolvis/Fns-Web.git"
DOMAIN="flatandstrong.com"
DOMAIN_ALT="www.flatandstrong.com"
LETSENCRYPT_EMAIL="neupanedip3@gmail.com"

# ============================================================
# 0. Must run as root
# ============================================================
if [[ $EUID -ne 0 ]]; then
  echo "Run as root (or with sudo). Exiting." >&2
  exit 1
fi

echo ">>> Bootstrapping droplet for $DOMAIN"
export DEBIAN_FRONTEND=noninteractive

# ============================================================
# 1. System update
# ============================================================
echo ">>> [1/9] apt update & upgrade"
apt-get update -y
apt-get -o Dpkg::Options::="--force-confold" upgrade -y
apt-get install -y \
  ca-certificates curl gnupg lsb-release \
  ufw fail2ban git unattended-upgrades \
  nginx software-properties-common

# ============================================================
# 2. Create deploy user (no password, sudoer, copy root's authorized_keys)
# ============================================================
echo ">>> [2/9] create user '$DEPLOY_USER'"
if ! id -u "$DEPLOY_USER" >/dev/null 2>&1; then
  adduser --disabled-password --gecos "" "$DEPLOY_USER"
  usermod -aG sudo "$DEPLOY_USER"
  echo "$DEPLOY_USER ALL=(ALL) NOPASSWD:ALL" > "/etc/sudoers.d/90-$DEPLOY_USER"
  chmod 0440 "/etc/sudoers.d/90-$DEPLOY_USER"
fi

# Copy SSH keys from root so you can SSH in as deploy
mkdir -p "/home/$DEPLOY_USER/.ssh"
if [[ -f /root/.ssh/authorized_keys ]]; then
  cp /root/.ssh/authorized_keys "/home/$DEPLOY_USER/.ssh/authorized_keys"
fi
chown -R "$DEPLOY_USER:$DEPLOY_USER" "/home/$DEPLOY_USER/.ssh"
chmod 700 "/home/$DEPLOY_USER/.ssh"
[[ -f "/home/$DEPLOY_USER/.ssh/authorized_keys" ]] && chmod 600 "/home/$DEPLOY_USER/.ssh/authorized_keys"

# ============================================================
# 3. SSH hardening (disable root password login, keep key login working)
# ============================================================
echo ">>> [3/9] SSH hardening"
SSHD_CONF=/etc/ssh/sshd_config
sed -i 's/^#\?PasswordAuthentication.*/PasswordAuthentication no/' "$SSHD_CONF"
sed -i 's/^#\?PermitRootLogin.*/PermitRootLogin prohibit-password/' "$SSHD_CONF"
sed -i 's/^#\?ChallengeResponseAuthentication.*/ChallengeResponseAuthentication no/' "$SSHD_CONF"
systemctl reload ssh || systemctl reload sshd || true

# ============================================================
# 4. Firewall
# ============================================================
echo ">>> [4/9] UFW firewall"
ufw --force reset
ufw default deny incoming
ufw default allow outgoing
ufw allow OpenSSH
ufw allow 'Nginx Full'   # opens 80 & 443
ufw --force enable

# ============================================================
# 5. fail2ban (default jail.local for sshd is fine)
# ============================================================
echo ">>> [5/9] fail2ban"
systemctl enable --now fail2ban

# ============================================================
# 6. Docker Engine + Compose plugin (official repo)
# ============================================================
echo ">>> [6/9] Docker Engine + Compose plugin"
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg \
  | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg

# shellcheck disable=SC1091
. /etc/os-release
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
https://download.docker.com/linux/ubuntu $VERSION_CODENAME stable" \
  > /etc/apt/sources.list.d/docker.list

apt-get update -y
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

usermod -aG docker "$DEPLOY_USER"
systemctl enable --now docker

# ============================================================
# 7. App directory + clone
# ============================================================
echo ">>> [7/9] clone repo into $APP_DIR"
mkdir -p "$APP_DIR"
chown "$DEPLOY_USER:$DEPLOY_USER" "$APP_DIR"

if [[ ! -d "$APP_DIR/.git" ]]; then
  sudo -u "$DEPLOY_USER" git clone "$REPO_URL" "$APP_DIR"
else
  echo "    repo already cloned, pulling latest"
  sudo -u "$DEPLOY_USER" git -C "$APP_DIR" pull --ff-only
fi

# ============================================================
# 8. Nginx site
# ============================================================
echo ">>> [8/9] Nginx site config"
NGINX_SRC="$APP_DIR/nginx/fns-web.conf"
NGINX_DST="/etc/nginx/sites-available/fns-web.conf"

if [[ -f "$NGINX_SRC" ]]; then
  cp "$NGINX_SRC" "$NGINX_DST"
  ln -sf "$NGINX_DST" /etc/nginx/sites-enabled/fns-web.conf
  rm -f /etc/nginx/sites-enabled/default

  # Temporarily disable the HTTPS server block so nginx can start
  # before the cert exists. Certbot will re-enable it.
  sed -i 's/^\(\s*listen 443 ssl\)/    # \1/' "$NGINX_DST"
  sed -i 's/^\(\s*listen \[::\]:443 ssl\)/    # \1/' "$NGINX_DST"
  sed -i 's/^\(\s*http2 on\)/    # \1/' "$NGINX_DST"

  mkdir -p /var/www/certbot
  nginx -t
  systemctl reload nginx
else
  echo "!! $NGINX_SRC not found — skipping nginx config copy."
fi

# ============================================================
# 9. Certbot (snap is the official recommendation)
# ============================================================
echo ">>> [9/9] Certbot"
apt-get install -y snapd
snap install core; snap refresh core
snap install --classic certbot || true
ln -sf /snap/bin/certbot /usr/bin/certbot

cat <<EOF

==============================================================
Bootstrap complete.

Next steps (run as the 'deploy' user — log out, then SSH back in
as deploy@$( hostname -I | awk '{print $1}' ) ):

  1. Confirm DNS is pointing at this droplet:
       dig +short $DOMAIN     # should return $(hostname -I | awk '{print $1}')
       dig +short $DOMAIN_ALT

  2. First app build & start:
       cd $APP_DIR
       sudo docker compose up -d --build
       sudo docker compose logs -f web    # ctrl-c when you see "Ready"

  3. Issue the Let's Encrypt cert (this rewrites the nginx config
     to add the SSL listen + redirect):
       sudo certbot --nginx \\
         -d $DOMAIN -d $DOMAIN_ALT \\
         --non-interactive --agree-tos \\
         -m $LETSENCRYPT_EMAIL --redirect

  4. Visit https://$DOMAIN — should be live.

  5. Re-deploys from here use deploy/redeploy.sh (or the GitHub
     Actions workflow once the SSH secret is set).
==============================================================
EOF
