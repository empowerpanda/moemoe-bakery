#!/bin/bash
# ================================================================
# 萌萌烘焙屋 — 一鍵 git init + 推到 GitHub
# 使用 gh CLI（須先 gh auth login）
# ================================================================

set -e
cd "$(dirname "$0")"

REPO_NAME="moemoe-bakery"
VISIBILITY="--public"   # 想要私有就改成 --private

echo ""
echo "🍪 萌萌烘焙屋 部署助手"
echo "=========================================="
echo "工作目錄：$(pwd)"
echo ""

# 確認 gh 已安裝且已登入
if ! command -v gh >/dev/null 2>&1; then
    echo "❌ 找不到 gh CLI。請先安裝：brew install gh"
    read -p "按 Enter 關閉..."
    exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
    echo "⚠️  gh 還沒登入，即將開啟登入流程..."
    gh auth login
fi

GH_USER=$(gh api user --jq .login)
echo "✅ GitHub 帳號：$GH_USER"
echo ""

# 如果已經是 git repo，就直接 commit + push
if [ -d .git ]; then
    echo "📁 已經是 git repo，準備 commit + push..."
    git add .
    if git diff --cached --quiet; then
        echo "ℹ️  沒有新變更要 commit"
    else
        read -p "請輸入 commit 訊息（直接 Enter 用預設）: " MSG
        MSG=${MSG:-"Update site"}
        git commit -m "$MSG"
    fi
    git push
    echo ""
    echo "✅ 已推送到 GitHub"
    REPO_URL="https://github.com/$GH_USER/$REPO_NAME"
else
    echo "🆕 初始化 git repo..."
    git init -b main
    git add .
    git commit -m "Initial commit: split & optimized 萌萌烘焙屋 site"

    # 檢查 GitHub 上是否已有同名 repo
    if gh repo view "$GH_USER/$REPO_NAME" >/dev/null 2>&1; then
        echo "⚠️  GitHub 上已有 $GH_USER/$REPO_NAME，直接接上 remote..."
        git remote add origin "https://github.com/$GH_USER/$REPO_NAME.git"
        git push -u origin main
    else
        echo "🚀 建立新 repo $GH_USER/$REPO_NAME 並推送..."
        gh repo create "$REPO_NAME" $VISIBILITY \
            --description "萌萌烘焙屋 Moe Moe Bakery — 品牌官網" \
            --source=. --remote=origin --push
    fi
    REPO_URL="https://github.com/$GH_USER/$REPO_NAME"
fi

echo ""
echo "=========================================="
echo "🎉 完成！"
echo "Repo: $REPO_URL"
echo ""
echo "下一步：到 Cloudflare Pages dashboard 建立專案"
echo "  → https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages"
echo "  → Connect to Git → 選 $REPO_NAME"
echo "  → Build command 留空、Output dir 設 /"
echo "=========================================="
echo ""
read -p "按 Enter 關閉視窗..."
