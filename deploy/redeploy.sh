#!/usr/bin/env bash
# deploy/redeploy.sh
#
# Idempotent redeploy: pull main, rebuild image, restart container, prune dangling.
# Run as the deploy user on the server:
#   cd /srv/fns-web && ./deploy/redeploy.sh
# Or via GitHub Actions over SSH (see .github/workflows/deploy.yml).

set -euo pipefail

APP_DIR="${APP_DIR:-/srv/fns-web}"
BRANCH="${BRANCH:-main}"

cd "$APP_DIR"

echo "[$(date -Iseconds)] redeploy start (branch=$BRANCH)"

# 1. Pull latest
git fetch --all --prune
git checkout "$BRANCH"
git reset --hard "origin/$BRANCH"

# 2. Rebuild + restart (compose v2 syntax)
sudo docker compose pull || true            # in case any base images changed
sudo docker compose up -d --build --remove-orphans

# 3. Wait for healthy (best-effort, 90s budget)
echo "Waiting for container to become healthy…"
for i in {1..30}; do
  status=$(sudo docker inspect -f '{{.State.Health.Status}}' fns-web 2>/dev/null || echo "starting")
  if [[ "$status" == "healthy" ]]; then
    echo "  ✓ healthy after ${i}x3s"
    break
  fi
  sleep 3
done

# 4. Reclaim disk — remove old image layers
sudo docker image prune -f
sudo docker builder prune -f >/dev/null 2>&1 || true

echo "[$(date -Iseconds)] redeploy done"
sudo docker compose ps
