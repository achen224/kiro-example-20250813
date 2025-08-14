# 設計文件

## 概述

blog-1 是一個基於 Nuxt v4 的現代化部落格網站，使用 Markdown 檔案作為內容管理系統。專案採用檔案系統路由、伺服器端渲染，並支援靜態生成以獲得最佳效能。

## 架構

### 整體架構
- **前端框架**: Nuxt v4 (Vue 3 + Vite)
- **內容管理**: Nuxt Content v2 模組
- **樣式**: CSS/SCSS 或 Tailwind CSS
- **部署**: 靜態生成 (SSG) 或伺服器端渲染 (SSR)

### 目錄結構
```
blog-1/
├── app/
│   ├── app.vue                 # 根組件
│   ├── assets/
│   │   └── css/
│   │       └── main.css        # 全域樣式
│   ├── components/
│   │   ├── BlogPost.vue        # 文章卡片組件
│   │   ├── Navigation.vue      # 導航組件
│   │   └── Layout.vue          # 佈局組件
│   ├── composables/
│   │   └── useBlog.js          # 部落格相關邏輯
│   ├── layouts/
│   │   └── default.vue         # 預設佈局
│   └── pages/
│       ├── index.vue           # 首頁 (文章列表)
│       ├── about.vue           # 關於頁面
│       └── blog/
│           └── [...slug].vue   # 動態文章頁面
├── content/
│   └── blog/
│       ├── first-post.md       # 範例文章
│       └── second-post.md      # 範例文章
├── public/
│   └── favicon.ico
├── nuxt.config.ts              # Nuxt 配置
└── package.json
```

## 組件和介面

### 核心組件

#### 1. BlogPost.vue
- **用途**: 顯示文章卡片在列表頁面
- **Props**: 
  - `post`: 文章物件 (標題、摘要、日期、slug)
- **功能**: 
  - 顯示文章標題、摘要、發布日期
  - 提供點擊導航到文章詳細頁面

#### 2. Navigation.vue
- **用途**: 網站主導航
- **功能**:
  - 首頁連結
  - 關於頁面連結
  - 響應式選單 (行動裝置)

#### 3. Layout.vue
- **用途**: 頁面佈局容器
- **功能**:
  - 包含導航組件
  - 定義頁面結構
  - 響應式設計

### 頁面組件

#### 1. pages/index.vue (首頁)
- **功能**:
  - 載入所有部落格文章
  - 顯示文章列表
  - 分頁功能 (如需要)

#### 2. pages/blog/[...slug].vue (文章詳細頁面)
- **功能**:
  - 根據 slug 載入特定文章
  - 渲染 Markdown 內容
  - 處理 404 錯誤

#### 3. pages/about.vue (關於頁面)
- **功能**:
  - 靜態關於內容
  - 可選擇使用 Markdown

### Composables

#### useBlog.js
- **功能**:
  - 提供文章查詢邏輯
  - 處理文章排序和過濾
  - 統一的錯誤處理

## 資料模型

### 文章 Frontmatter 結構
```yaml
---
title: "文章標題"
description: "文章摘要"
date: "2024-01-15"
tags: ["nuxt", "vue", "markdown"]
author: "作者名稱"
published: true
---
```

### 文章物件結構 (JavaScript)
```javascript
// 文章物件範例
const blogPost = {
  _path: '/blog/first-post',
  title: '文章標題',
  description: '文章摘要',
  date: '2024-01-15',
  tags: ['nuxt', 'vue', 'markdown'],
  author: '作者名稱',
  published: true,
  body: {} // Markdown 內容物件
}
```

## 錯誤處理

### 404 錯誤
- 當文章不存在時顯示友善的 404 頁面
- 提供返回首頁的連結

### 內容載入錯誤
- 使用 try-catch 包裝內容查詢
- 顯示載入失敗訊息
- 提供重試機制

### 開發模式錯誤
- 詳細的錯誤訊息和堆疊追蹤
- 熱重載錯誤恢復

## 測試策略

### 單元測試
- 組件測試 (Vue Test Utils + Vitest)
- Composables 邏輯測試
- 工具函數測試

### 整合測試
- 頁面渲染測試
- 路由導航測試
- 內容載入測試

### E2E 測試 (可選)
- 使用者流程測試
- 跨瀏覽器相容性測試

## 效能最佳化

### 靜態生成
- 預渲染所有文章頁面
- 最佳化圖片載入
- CSS 和 JS 最小化

### SEO 最佳化
- Meta 標籤管理
- Open Graph 支援
- 結構化資料

### 快取策略
- 靜態資源快取
- API 回應快取
- 瀏覽器快取最佳化

## 響應式設計

### 斷點
- 行動裝置: < 768px
- 平板: 768px - 1024px
- 桌面: > 1024px

### 佈局調整
- 行動裝置: 單欄佈局，漢堡選單
- 平板: 雙欄佈局，簡化導航
- 桌面: 完整佈局，所有功能可見

## 技術決策

### Nuxt Content vs 自定義 Markdown 處理
- **選擇**: Nuxt Content v2
- **理由**: 
  - 內建 Markdown 解析
  - 自動路由生成
  - 強大的查詢 API
  - 熱重載支援

### CSS 框架選擇
- **選擇**: 原生 CSS 或 Tailwind CSS
- **理由**: 
  - 保持輕量
  - 完全控制樣式
  - 更好的效能

### 部署策略
- **選擇**: 靜態生成 (SSG)
- **理由**:
  - 最佳效能
  - 簡單部署
  - 良好的 SEO
  - 低成本託管