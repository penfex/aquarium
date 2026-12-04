#!/usr/bin/env bash
# 把当前仓库部署到服务器上的静态子域名。
#
# 服务器上：/opt/aquarium 是源码检出（git pull 更新），/var/www/subdomains/aquarium 是站点目录。
# 本脚本做的事：① ssh 到服务器 git pull + 构建 → ② sudo rsync 到站点目录 → ③ 校验 HTTPS。
#
# 用法：
#   tools/deploy-remote.sh                 # 用下面默认值
#   DEPLOY_HOST=1.2.3.4 tools/deploy-remote.sh
#
# 可覆盖的环境变量：DEPLOY_HOST DEPLOY_PORT DEPLOY_USER DEPLOY_KEY DEPLOY_PATH SRC_DIR
set -euo pipefail

DEPLOY_HOST="${DEPLOY_HOST:-34.97.142.145}"
DEPLOY_PORT="${DEPLOY_PORT:-22222}"
DEPLOY_USER="${DEPLOY_USER:-dskj}"
DEPLOY_KEY="${DEPLOY_KEY:-$HOME/.ssh/google_compute_engine}"
DEPLOY_PATH="${DEPLOY_PATH:-/var/www/subdomains/aquarium}"
SRC_DIR="${SRC_DIR:-/opt/aquarium}"
SITE_HOST="${SITE_HOST:-aquarium.penfex.top}"

# ControlPath=none：别复用控制连接，避免认证/端口切换时出现假阳性
SSH_OPTS=(-p "$DEPLOY_PORT" -i "$DEPLOY_KEY" -o IdentitiesOnly=yes
          -o ControlPath=none -o BatchMode=yes -o ConnectTimeout=15
          -o StrictHostKeyChecking=accept-new)
TARGET="$DEPLOY_USER@$DEPLOY_HOST"

echo "▶ 1/3 服务器上更新源码并构建（$SRC_DIR）"
ssh "${SSH_OPTS[@]}" "$TARGET" "bash -s" <<REMOTE
set -euo pipefail
cd "$SRC_DIR"
git pull --ff-only
npm install --no-audit --no-fund
node tools/build.mjs
REMOTE

echo "▶ 2/3 同步到站点目录（$DEPLOY_PATH）"
ssh "${SSH_OPTS[@]}" "$TARGET" "bash -s" <<REMOTE
set -euo pipefail
sudo -n mkdir -p "$DEPLOY_PATH"
sudo -n rsync -a --delete "$SRC_DIR/dist/" "$DEPLOY_PATH/"
sudo -n chown -R deploy:deploy "$DEPLOY_PATH"
sudo -n find "$DEPLOY_PATH" -type d -exec chmod 755 {} +
sudo -n find "$DEPLOY_PATH" -type f -exec chmod 644 {} +
sudo -n du -sh "$DEPLOY_PATH"
REMOTE

echo "▶ 3/3 校验"
ssh "${SSH_OPTS[@]}" "$TARGET" \
  "curl -sS -o /dev/null -w '  首页 %{http_code}（%{size_download} 字节）\\n' \
   --resolve $SITE_HOST:443:127.0.0.1 https://$SITE_HOST/"

echo "✅ 完成：https://$SITE_HOST/"
