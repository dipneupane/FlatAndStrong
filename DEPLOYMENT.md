# Deploying Fns-Web to DigitalOcean (Docker + Nginx + Let's Encrypt)

This document walks you, the project owner, through deploying this Next.js
app to a DigitalOcean droplet end-to-end. The DevOps side (Dockerfile,
compose, nginx, scripts, CI) is already committed; you'll run a few commands
on your droplet and add one GitHub secret.

**Target:** `https://flatandstrong.com` running on droplet `68.183.97.240`.

---

## 0. What's already wired up in the repo

```
.
├── Dockerfile                  # multi-stage build, Node 22 alpine, standalone output
├── .dockerignore
├── docker-compose.yml          # binds web to 127.0.0.1:3000 (nginx proxies in)
├── next.config.ts              # `output: 'standalone'` added
├── nginx/
│   └── fns-web.conf            # /etc/nginx/sites-available/fns-web.conf
├── deploy/
│   ├── bootstrap.sh            # one-time droplet setup
│   └── redeploy.sh             # idempotent redeploy
└── .github/workflows/
    └── deploy.yml              # auto-deploy on push to main
```

---

## 1. Point DNS at the droplet — **do this first**

In your DNS provider (DigitalOcean Networking, Cloudflare, Namecheap, etc.):

| Type | Host | Value           | TTL |
|------|------|-----------------|-----|
| A    | @    | 68.183.97.240   | 300 |
| A    | www  | 68.183.97.240   | 300 |

Wait until both resolve (you can check from your laptop):

```bash
dig +short flatandstrong.com
dig +short www.flatandstrong.com
# both should print: 68.183.97.240
```

Certbot will fail if DNS isn't pointing at the droplet yet, so don't skip this.

---

## 2. Get a working SSH key onto the droplet

If you set up the droplet with a DigitalOcean SSH key already, skip to step 3.
Otherwise, from your laptop:

```bash
# Generate a key if you don't have one
ssh-keygen -t ed25519 -C "you@example.com"

# Copy it to the droplet (you'll be prompted for the root password)
ssh-copy-id root@68.183.97.240

# Test
ssh root@68.183.97.240 'echo ok'
```

---

## 3. Run the bootstrap script (one time, as root)

This installs Docker, Nginx, Certbot, hardens SSH, sets up the `deploy` user,
and clones the repo into `/srv/fns-web`.

```bash
ssh root@68.183.97.240

# Pull the bootstrap script straight from GitHub
curl -fsSL https://raw.githubusercontent.com/Absolvis/Fns-Web/main/deploy/bootstrap.sh -o bootstrap.sh
chmod +x bootstrap.sh
./bootstrap.sh
```

The script prints the next steps when it's done. **Log out and SSH back in as
the new `deploy` user** for the rest:

```bash
ssh deploy@68.183.97.240
```

> **Note on the repo:** `bootstrap.sh` clones from
> `https://github.com/Absolvis/Fns-Web.git`. If you want the server to pull
> from `dipneupane/Fns-web` (your fork) instead, edit `REPO_URL` near the top
> of `deploy/bootstrap.sh` before running it.

---

## 4. First build & start

```bash
cd /srv/fns-web
sudo docker compose up -d --build
sudo docker compose logs -f web
# wait for "Ready" / "started server on 0.0.0.0:3000", then ctrl-c
```

Quick smoke test on the box itself:

```bash
curl -I http://127.0.0.1:3000     # expect HTTP/1.1 200
```

At this point the site is reachable as plain HTTP on the droplet IP — nginx
is already proxying port 80 to the container. Visit
`http://flatandstrong.com` and confirm it loads.

---

## 5. Issue the Let's Encrypt certificate

```bash
sudo certbot --nginx \
  -d flatandstrong.com -d www.flatandstrong.com \
  --non-interactive --agree-tos \
  -m neupanedip3@gmail.com --redirect
```

Certbot will:
1. Solve the HTTP-01 challenge over port 80,
2. Edit `/etc/nginx/sites-available/fns-web.conf` to add `ssl_certificate*` lines
   and an HTTP→HTTPS redirect,
3. Reload nginx.

Renewals run automatically via the systemd `snap.certbot.renew.timer`. Verify:

```bash
sudo certbot renew --dry-run
```

Visit `https://flatandstrong.com` — green padlock, app loads.

After you've confirmed HTTPS works end-to-end for a day or two, you can flip
on HSTS by uncommenting the `Strict-Transport-Security` line in
`/etc/nginx/sites-available/fns-web.conf` and `sudo systemctl reload nginx`.

---

## 6. Wire up GitHub Actions auto-deploy

The workflow lives at `.github/workflows/deploy.yml` and SSHes into the
droplet on every push to `main` to run `deploy/redeploy.sh`.

### 6a. Generate a dedicated deploy key (on your laptop)

```bash
ssh-keygen -t ed25519 -C "github-actions-fns-web" -f gh_deploy_key -N ""
```

This produces `gh_deploy_key` (private) and `gh_deploy_key.pub` (public).

### 6b. Authorize the public key on the droplet

```bash
ssh deploy@68.183.97.240
mkdir -p ~/.ssh && chmod 700 ~/.ssh
# paste the contents of gh_deploy_key.pub onto a new line in:
nano ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

Smoke-test from your laptop:

```bash
ssh -i gh_deploy_key deploy@68.183.97.240 'echo ok'
```

### 6c. Add the secrets in GitHub

Go to **`dipneupane/Fns-web` → Settings → Secrets and variables → Actions →
New repository secret** and add:

| Name              | Value                                     |
|-------------------|-------------------------------------------|
| `SSH_HOST`        | `68.183.97.240`                           |
| `SSH_USER`        | `deploy`                                  |
| `SSH_PORT`        | `22`                                      |
| `SSH_PRIVATE_KEY` | contents of `gh_deploy_key` (the private one, including the `-----BEGIN ... PRIVATE KEY-----` lines) |
| `APP_DIR`         | `/srv/fns-web` (optional — this is the default) |

> If the deploy workflow lives in `dipneupane/Fns-web` but the server clones
> from `Absolvis/Fns-Web`, you'll need to either (a) merge changes from one
> into the other before deploying, or (b) change `REPO_URL` in
> `deploy/bootstrap.sh` to `https://github.com/dipneupane/Fns-web.git` and
> re-clone. I recommend picking one repo as canonical.

### 6d. Trigger it

Push a commit to `main`, or run the workflow manually from the Actions tab.
Watch the run — it should SSH in, pull, rebuild, restart, and report healthy.

---

## 7. Day-to-day operations

```bash
# View live logs
sudo docker compose -f /srv/fns-web/docker-compose.yml logs -f web

# Manual redeploy (no GitHub Actions)
ssh deploy@68.183.97.240 'cd /srv/fns-web && ./deploy/redeploy.sh'

# Restart without rebuilding (e.g. after changing env)
sudo docker compose -f /srv/fns-web/docker-compose.yml restart web

# Check disk
df -h
sudo docker system df

# Nginx
sudo nginx -t && sudo systemctl reload nginx
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

---

## 8. Env vars and secrets

Env is split into two files:

| File | In git? | Holds |
|---|---|---|
| `.env.production` | Yes | Public values only: `NEXT_PUBLIC_*` API URLs, `AUTH_URL`, `AUTH_TRUST_HOST`. Baked into the build. |
| `.env.secrets` | **No** (gitignored, server only) | `AUTH_SECRET` and any other secret. Injected at runtime by `docker-compose.yml`. |

**Create or rotate `.env.secrets` on the droplet** (as the `deploy` user):

```bash
cd /srv/fns-web
umask 077
printf 'AUTH_SECRET=%s\n' "$(openssl rand -base64 48)" > .env.secrets
sudo docker compose up -d --force-recreate
```

Rotating `AUTH_SECRET` signs everyone out once; they just log in again.
`git reset --hard` in `redeploy.sh` leaves this file alone because it is untracked.
Compose refuses to start the container if `.env.secrets` is missing.

**Public values:** edit `.env.production`, commit and push to `main`. The
auto-deploy rebuilds the image with the new `NEXT_PUBLIC_*` values.

**Vercel previews** (`vercel.sh`): set `AUTH_SECRET` in the Vercel project's
Environment Variables. Never put it in a committed `.env.*` file.

---

## 9. Troubleshooting

| Symptom | Likely cause / fix |
|---|---|
| `certbot` fails with "DNS problem" | DNS hasn't propagated yet — wait, recheck with `dig`. |
| Site loads on IP but not domain | DNS A record missing or wrong — recheck step 1. |
| 502 Bad Gateway | Container is down or unhealthy. `sudo docker compose ps`, `…logs web`. |
| `docker compose up` fails on build | Usually a missing `.env.production`. Confirm it exists in the repo and was pulled. |
| `env file .env.secrets not found` | Create it on the droplet (see step 8). |
| Out-of-memory during build | The 1 GB droplets are tight. Either resize to 2 GB or add swap: `fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile && echo '/swapfile none swap sw 0 0' >> /etc/fstab` |
| SSH locked out | Use the DigitalOcean web console to log in as root and check `/etc/ssh/sshd_config` + `~deploy/.ssh/authorized_keys`. |

---

## 10. What to do before going live

- [ ] DNS A records for `flatandstrong.com` and `www` point to `68.183.97.240`
- [ ] `bootstrap.sh` finished cleanly
- [ ] `docker compose ps` shows `fns-web` healthy
- [ ] `https://flatandstrong.com` returns the app with a valid cert
- [ ] `.env.secrets` created on the droplet with a fresh `AUTH_SECRET` (see step 8)
- [ ] GitHub Actions secrets added; a manual workflow run succeeds
- [ ] HSTS header turned on once HTTPS has been stable for a few days
