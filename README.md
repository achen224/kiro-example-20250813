# Blog-1 - Nuxt v4 部落格網站

使用 Nuxt v4 和 Markdown 建立的現代化部落格網站。

## 🌟 功能特色

- 📝 **Markdown 支援** - 使用 Markdown 撰寫和管理文章
- 🎨 **響應式設計** - 完美支援桌面、平板和手機
- 🚀 **Nuxt v4** - 基於最新 Nuxt 框架的現代化架構
- 🔍 **SEO 最佳化** - 內建 meta 標籤、sitemap 和 robots.txt
- 📱 **行動優先** - 優先考慮行動裝置體驗
- 🏷️ **標籤系統** - 文章分類和標籤雲功能
- ⚡ **靜態生成** - 支援 SSG 部署，載入速度極快
- 🎯 **TypeScript** - 完整的類型支援

## 🛠️ 技術棧

- **框架**: Nuxt v4.0.3
- **內容管理**: Nuxt Content v2.13.2
- **前端**: Vue 3 + TypeScript
- **樣式**: 原生 CSS3 (響應式設計)
- **部署**: 靜態生成 (SSG)

## 🚀 快速開始

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

訪問 [http://localhost:3000](http://localhost:3000) 查看網站

### 建置專案

```bash
npm run build
```

### 生成靜態網站

```bash
npm run generate
```

### 預覽生成的網站

```bash
npm run preview
```

## 📁 專案結構

```
blog-1/
├── app/
│   ├── components/          # Vue 組件
│   │   ├── BlogPost.vue     # 文章卡片組件
│   │   └── Navigation.vue   # 導航組件
│   ├── composables/         # 組合式函數
│   │   └── useBlog.js       # 部落格相關邏輯
│   ├── layouts/             # 佈局模板
│   │   └── default.vue      # 預設佈局
│   ├── pages/               # 頁面路由
│   │   ├── index.vue        # 首頁
│   │   ├── about.vue        # 關於頁面
│   │   └── blog/
│   │       └── [...slug].vue # 動態文章頁面
│   └── assets/              # 靜態資源
│       └── css/
│           └── main.css     # 全域樣式
├── content/
│   └── blog/                # Markdown 文章
├── public/                  # 公開檔案
├── server/                  # 伺服器端程式碼
└── .kiro/specs/             # 專案規格文件
```

## 📝 新增文章

在 `content/blog/` 目錄下建立新的 `.md` 檔案：

```markdown
---
title: "文章標題"
description: "文章摘要"
date: "2024-01-15"
tags: ["標籤1", "標籤2"]
author: "作者名稱"
published: true
---

# 文章內容

這裡是文章的 Markdown 內容...
```

## 🎨 自訂樣式

修改 `app/assets/css/main.css` 來自訂網站樣式。

## 📊 已完成功能

- ✅ 專案基礎結構和配置
- ✅ Markdown 內容管理 (6 篇測試文章)
- ✅ 響應式佈局和導航組件
- ✅ 文章列表和詳細頁面
- ✅ 部落格 Composable 邏輯
- ✅ SEO 和 Meta 標籤管理
- ✅ 404 錯誤處理
- ✅ 關於頁面
- ✅ 標籤系統
- ✅ 全域樣式和響應式設計

## 🚀 部署

### Netlify
1. 連接 Git 儲存庫
2. 建置命令：`npm run generate`
3. 發布目錄：`.output/public`

### Vercel
1. 連接 Git 儲存庫
2. 框架預設：Nuxt.js
3. 自動偵測建置設定

詳細部署說明請參考 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 📄 授權

MIT License

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！

---

**開發者**: 使用 Kiro AI 協助開發  
**版本**: v1.0.0  
**最後更新**: 2024-01-15