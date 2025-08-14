# 我的部落格

使用 Nuxt v4 和 Markdown 建立的現代化部落格網站。

## 功能特色

- ✨ 使用 Nuxt v4 框架
- 📝 支援 Markdown 格式撰寫文章
- 📱 響應式設計，適合各種裝置
- 🎨 簡潔美觀的介面設計
- 🚀 靜態生成，快速載入
- 🔍 SEO 最佳化
- 🏷️ 標籤系統
- 📊 文章統計

## 技術棧

- **框架**: Nuxt v4
- **前端**: Vue 3
- **內容管理**: Nuxt Content v2
- **樣式**: CSS3 (響應式設計)
- **部署**: 靜態生成 (SSG)

## 專案結構

```
blog-1/
├── app/
│   ├── app.vue                 # 根組件
│   ├── assets/
│   │   └── css/
│   │       └── main.css        # 全域樣式
│   ├── components/
│   │   ├── BlogPost.vue        # 文章卡片組件
│   │   └── Navigation.vue      # 導航組件
│   ├── composables/
│   │   └── useBlog.js          # 部落格相關邏輯
│   ├── layouts/
│   │   └── default.vue         # 預設佈局
│   ├── pages/
│   │   ├── index.vue           # 首頁 (文章列表)
│   │   ├── about.vue           # 關於頁面
│   │   └── blog/
│   │       └── [...slug].vue   # 動態文章頁面
│   └── error.vue               # 錯誤頁面
├── content/
│   └── blog/                   # Markdown 文章檔案
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── nuxt.config.ts              # Nuxt 配置
└── package.json
```

## 開始使用

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

開發伺服器將在 `http://localhost:3000` 啟動。

### 建置生產版本

```bash
npm run build
```

### 預覽生產版本

```bash
npm run preview
```

## 撰寫文章

1. 在 `content/blog/` 目錄下建立新的 `.md` 檔案
2. 在檔案開頭加入 frontmatter：

```yaml
---
title: "文章標題"
description: "文章摘要"
date: "2024-01-25"
tags: ["標籤1", "標籤2"]
author: "作者名稱"
published: true
---
```

3. 在 frontmatter 下方撰寫 Markdown 內容
4. 儲存檔案，開發模式下會自動重新載入

## 部署

### 靜態生成

```bash
npm run generate
```

生成的靜態檔案將在 `.output/public` 目錄中。

### 部署到 Vercel

1. 將專案推送到 GitHub
2. 在 Vercel 中匯入專案
3. 設定建置命令為 `npm run build`
4. 設定輸出目錄為 `.output/public`

### 部署到 Netlify

1. 將專案推送到 GitHub
2. 在 Netlify 中匯入專案
3. 設定建置命令為 `npm run build`
4. 設定發布目錄為 `.output/public`

## 自訂配置

### 修改網站資訊

編輯 `nuxt.config.ts` 中的 `app.head` 部分：

```typescript
app: {
  head: {
    title: '你的部落格名稱',
    meta: [
      { name: 'description', content: '你的部落格描述' },
      // 其他 meta 標籤...
    ]
  }
}
```

### 修改樣式

編輯 `app/assets/css/main.css` 來自訂網站樣式。

### 新增頁面

在 `app/pages/` 目錄下建立新的 `.vue` 檔案即可自動生成路由。

## 貢獻

歡迎提交 Issue 和 Pull Request！

## 授權

MIT License

## 聯絡方式

- Email: hello@example.com
- GitHub: @username