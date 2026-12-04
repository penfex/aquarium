#!/usr/bin/env bash
# 把当前仓库部署到服务器上的静态子域名。
#
# 服务器上：/opt/aquarium 是源码检出（git pull 更新），/var/www/subdomains/aquarium 是站点目录。
# 流程：① ssh 到服务器 git pull + 构建  ② sudo rsync 到站点目录  ③ 校验 HTTPS。
#
# 用法：
#   tools/deploy-remote.sh
#   DEPLOY_HOST=1.2.3.4 SRC_DIR=/opt/xxx tools/deploy-remote.sh
#
# 可覆盖的环境变量：DEPLOY_HOST DEPLOY_PORT DEPLOY_USER DEPLOY_KEY DEPLOY_PATH SRC_DIR SITE_HOST
#                     DEPLOY_KNOWN_HOSTS（known_hosts 不可写时指到自己的文件）
set -euo pipefail

DEPLOY_HOST="${DEPLOY_HOST:-34.97.142.145}"
DEPLOY_PORT="${DEPLOY_PORT:-22222}"
DEPLOY_USER="${DEPLOY_USER:-dskj}"
DEPLOY_KEY="${DEPLOY_KEY:-$HOME/.ssh/google_compute_engine}"
DEPLOY_PATH="${DEPLOY_PATH:-/var/www/subdomains/aquarium}"
SRC_DIR="${SRC_DIR:-/opt/aquarium}"
DEPLOY_KNOWN_HOSTS="${DEPLOY_KNOWN_HOSTS:-}"
SITE_HOST="${SITE_HOST:-aquarium.penfex.top}"

# ControlPath=none：不复用控制连接，避免认证/端口切换时的假阳性
SSH_OPTS=(
  -p "$DEPLOY_PORT"
  -i "$DEPLOY_KEY"
  -o IdentitiesOnly=yes
  -o ControlPath=none
  -o BatchMode=yes
  -o ConnectTimeout=15
  -o StrictHostKeyChecking=accept-new
)
# 以 root 之类的身份跑时 ~/.ssh/known_hosts 可能不可写，可用 DEPLOY_KNOWN_HOSTS 指个别处
if [ -n "$DEPLOY_KNOWN_HOSTS" ]; then
  SSH_OPTS+=(-o "UserKnownHostsFile=$DEPLOY_KNOWN_HOSTS")
fi
TARGET="${DEPLOY_USER}@${DEPLOY_HOST}"

echo "== 1/3 服务器上更新源码并构建 =="
echo "   源码目录: ${SRC_DIR}"
ssh "${SSH_OPTS[@]}" "$TARGET" "bash -s -- '$SRC_DIR'" <<'REMOTE'
set -euo pipefail
cd "$1"
git pull --ff-only
npm install --no-audit --no-fund
node tools/build.mjs
REMOTE

echo "== 2/3 同步到站点目录 =="
echo "   站点目录: ${DEPLOY_PATH}"
ssh "${SSH_OPTS[@]}" "$TARGET" "bash -s -- '$SRC_DIR' '$DEPLOY_PATH'" <<'REMOTE'
set -euo pipefail
SRC="$1"
DEST="$2"
sudo -n mkdir -p "$DEST"
sudo -n rsync -a --delete "$SRC/dist/" "$DEST/"
sudo -n chown -R deploy:deploy "$DEST"
sudo -n find "$DEST" -type d -exec chmod 755 {} +
sudo -n find "$DEST" -type f -exec chmod 644 {} +
sudo -n du -sh "$DEST"
REMOTE

echo "== 3/3 校验 HTTPS =="
ssh "${SSH_OPTS[@]}" "$TARGET" "bash -s -- '$SITE_HOST'" <<'REMOTE'
set -euo pipefail
HOST="$1"
curl -sS -o /dev/null -w "   GET / -> %{http_code}\n" \
  --resolve "${HOST}:443:127.0.0.1" "https://${HOST}/"
curl -sS -o /dev/null -w "   GET /fish/v2/aji.glb -> %{http_code}\n" \
  --resolve "${HOST}:443:127.0.0.1" "https://${HOST}/fish/v2/aji.glb"
REMOTE

echo "== 完成: https://${SITE_HOST}/ =="
