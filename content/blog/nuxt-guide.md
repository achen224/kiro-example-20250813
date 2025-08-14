---
title: "Nuxt v4 開發指南"
description: "深入了解 Nuxt v4 的新功能和開發最佳實踐，包含實用的開發技巧。"
date: "2024-01-20"
tags: ["nuxt", "vue", "開發指南", "教學"]
author: "部落格作者"
published: true
---

# Nuxt v4 開發指南

Nuxt v4 帶來了許多令人興奮的新功能和改進。讓我們一起探索這些新特色！

## 主要新功能

### 1. 改進的檔案系統路由
Nuxt v4 提供了更靈活的路由系統：

- 自動路由生成
- 動態路由支援
- 巢狀路由結構

### 2. 增強的 Composables
新的 composables 讓開發更加便利：

```javascript
// 使用 useContent 載入內容
const { data: posts } = await useAsyncData('blog-posts', () => 
  queryContent('/blog').find()
)
```

### 3. 更好的 TypeScript 支援
雖然我們使用 JavaScript，但 Nuxt v4 的 TypeScript 支援也更加完善。

## 開發最佳實踐

### 組件結構
建議的組件目錄結構：

```
app/
├── components/
│   ├── Blog/
│   │   ├── Post.vue
│   │   └── List.vue
│   └── UI/
│       ├── Button.vue
│       └── Card.vue
```

### 效能最佳化
1. **使用 SSG**: 靜態生成提供最佳效能
2. **圖片最佳化**: 使用 Nuxt Image 模組
3. **程式碼分割**: 自動的路由層級分割

## 實用技巧

### 1. 內容查詢
使用 `queryContent()` 來查詢 Markdown 內容：

```javascript
// 取得所有已發布的文章
const posts = await queryContent('/blog')
  .where({ published: true })
  .sort({ date: -1 })
  .find()
```

### 2. 動態路由
建立動態路由頁面：

```vue
<!-- pages/blog/[...slug].vue -->
<template>
  <article>
    <h1>{{ data.title }}</h1>
    <ContentRenderer :value="data" />
  </article>
</template>

<script setup>
const { params } = useRoute()
const { data } = await useAsyncData(`blog-${params.slug}`, () =>
  queryContent(`/blog/${params.slug}`).findOne()
)
</script>
```

## 部署建議

### 靜態生成
配置 `nuxt.config.js` 進行靜態生成：

```javascript
export default defineNuxtConfig({
  nitro: {
    prerender: {
      routes: ['/sitemap.xml']
    }
  }
})
```

### 託管選項
推薦的託管平台：
- **Vercel**: 零配置部署
- **Netlify**: 強大的 CI/CD
- **GitHub Pages**: 免費靜態託管

## 總結

Nuxt v4 是一個強大且靈活的框架，特別適合建立現代化的網站和應用程式。透過合適的架構和最佳實踐，你可以建立出高效能且易於維護的專案。

繼續探索 Nuxt v4 的更多功能，讓你的開發體驗更上一層樓！