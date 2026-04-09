# 萌萌烘焙屋 Moe Moe Bakery

手作烘焙品牌單頁網站。使用 Tailwind CDN + vanilla JS，純靜態站，部署在 Cloudflare Pages。

## 檔案結構

```
moemoe-bakery/
├── index.html          # 主頁面（含 5 個分頁區塊：首頁/美味清單/職人精神/訂購流程/保存指南）
├── assets/
│   ├── styles.css      # 全站樣式
│   └── script.js       # 分頁切換 + 行動版選單
└── README.md
```

## 本機預覽

任何靜態伺服器都可以，例如：

```bash
cd moemoe-bakery
python3 -m http.server 8000
# 開啟 http://localhost:8000
```

或直接雙擊 `index.html`。

## 部署

推到 `main` 後，Cloudflare Pages 會自動觸發部署。

- Build command：*(留空)*
- Build output directory：`/`

## 這次優化項目

- 拆檔：HTML / CSS / JS 分離，後續維護不用再改一大包單檔
- 效能：preconnect 第三方、hero 圖 `preload` + `fetchpriority="high"`、所有圖片加 `width/height/decoding="async"` 減少 CLS
- 無障礙：skip link、`aria-label`/`aria-current`、所有圖片 `alt`、semantic `<main>`/`<article>`/`<figure>`/`<ol>`、`prefers-reduced-motion` 支援、`:focus-visible` 焦點框
- 行為：hash 路由（可直接分享 `#menu` 網址）、Esc 關閉行動選單、點擊外部關閉、back/forward 按鈕正常運作
