#!/usr/bin/env bash
# 把静态导出 out/ 推到 gh-pages 分支（GitHub Pages 从该分支根目录服务）。
set -e
cd "$(dirname "$0")/.."

REPO_URL=$(git config --get remote.origin.url)
echo "构建静态站（basePath 版）…"
DEPLOY_TARGET=pages npm run build

echo "推送 out/ → gh-pages …"
cd out
rm -rf .git
git init -q
git checkout -q -b gh-pages
git add -A
git -c user.email=deploy@local -c user.name=deploy commit -q -m "deploy"
git push -f -q "$REPO_URL" gh-pages
echo "已发布：https://ymjmz.github.io/rheuma-doctor-demo/"
