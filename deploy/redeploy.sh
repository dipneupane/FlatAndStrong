#!/usr/bin/env bash
# deploy/redeploy.sh
#
# Pulls the latest pre-built image from GHCR and restarts the container.
# The image itself is built by GitHub Actions on push to main.
#
# Run as the deploy user on the server:
#   cd /srv/fns-web && ./deploy/redeploy.sh
# Or via the GitHub Actions workflow (.github/workflows/deploy.yml).

set -euo pipefail

APP_DIR="${APP_DIR:-/srv/fns-web}"
BRANCH="${BRANCH:-main}"

cd "$APP_DIR"

echo "[$(date -Iseconds)] redeploy start (branch=$BRANCH)"

# 1. Pull latest compose file / scripts / nginx config from git
git fetch --all --prune
git checkout "$BRANCH"
git reset --hard "origin/$BRANCH"

# 2. Pull the new image from GHCR (built by GitHub Actions)
sudo docker compose pull

# 3. Recreate the container with the new image (no rebuild)
sudo docker compose up -d --remove-orphans

# 4. Wait for healthy (best-effort, 90s budget)
echo "Waiting for container to become healthy…"
for i in {1..30}; do
  status=$(sudo docker inspect -f '{{.State.Health.Status}}' fns-web 2>/dev/null || echo "starting")
  if [[ "$status" == "healthy" ]]; then
    echo "  ✓ healthy after ${i}x3s"
    break
  fi
  sleep 3
done

# 5. Reclaim disk — remove old image layers
sudo docker image prune -f >/dev/null 2>&1 || true

echo "[$(date -Iseconds)] redeploy done"
sudo docker compose ps
