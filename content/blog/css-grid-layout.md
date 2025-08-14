---
title: "CSS Grid 佈局完全攻略"
description: "掌握 CSS Grid 的核心概念和實用技巧，學習如何建立複雜的響應式網頁佈局，從基礎語法到進階應用一次搞懂。"
date: "2024-01-18"
tags: ["CSS", "網頁設計", "響應式設計"]
author: "設計師小王"
published: true
---

# CSS Grid 佈局完全攻略

CSS Grid 是現代網頁佈局的強大工具，它讓我們能夠輕鬆建立複雜的二維佈局系統。

## 基礎概念

### Grid Container 和 Grid Items

```css
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 100px 200px;
  gap: 20px;
}

.item {
  background-color: #f0f0f0;
  padding: 20px;
}
```

### 定義網格軌道

```css
.grid {
  display: grid;
  
  /* 使用固定尺寸 */
  grid-template-columns: 200px 300px 100px;
  
  /* 使用彈性單位 */
  grid-template-columns: 1fr 2fr 1fr;
  
  /* 使用 repeat() 函數 */
  grid-template-columns: repeat(3, 1fr);
  
  /* 混合使用 */
  grid-template-columns: 200px repeat(2, 1fr) 100px;
}
```

## 實用佈局範例

### 1. 經典的聖杯佈局

```css
.holy-grail {
  display: grid;
  grid-template-areas: 
    "header header header"
    "sidebar main aside"
    "footer footer footer";
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.aside { grid-area: aside; }
.footer { grid-area: footer; }
```

### 2. 卡片網格佈局

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  padding: 20px;
}

.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  padding: 20px;
}
```

### 3. 響應式圖片畫廊

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  grid-auto-rows: 200px;
  gap: 15px;
}

.gallery-item {
  overflow: hidden;
  border-radius: 8px;
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 特殊尺寸的項目 */
.gallery-item.large {
  grid-column: span 2;
  grid-row: span 2;
}
```

## 進階技巧

### 1. 自動放置和密集填充

```css
.auto-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  grid-auto-flow: dense; /* 密集填充 */
  gap: 10px;
}

.item-large {
  grid-column: span 2;
}
```

### 2. 對齊控制

```css
.centered-grid {
  display: grid;
  place-items: center; /* 項目居中 */
  place-content: center; /* 整個網格居中 */
  min-height: 100vh;
}

.aligned-grid {
  display: grid;
  justify-items: start; /* 水平對齊 */
  align-items: end; /* 垂直對齊 */
}
```

### 3. 響應式設計

```css
.responsive-grid {
  display: grid;
  gap: 20px;
}

/* 手機版 */
@media (max-width: 768px) {
  .responsive-grid {
    grid-template-columns: 1fr;
  }
}

/* 平板版 */
@media (min-width: 769px) and (max-width: 1024px) {
  .responsive-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 桌面版 */
@media (min-width: 1025px) {
  .responsive-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

## 實戰技巧

### 1. 使用 minmax() 創建彈性佈局

```css
.flexible-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  /* 最小 250px，最大填滿可用空間 */
}
```

### 2. 創建不規則佈局

```css
.masonry-like {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 10px; /* 小的行高 */
}

.masonry-item {
  /* 根據內容高度動態調整 */
  grid-row: span var(--row-span);
}
```

## 瀏覽器支援和回退方案

```css
.grid-container {
  /* 回退方案 */
  display: flex;
  flex-wrap: wrap;
  
  /* Grid 支援 */
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

/* 檢測 Grid 支援 */
@supports (display: grid) {
  .grid-container {
    /* Grid 特定樣式 */
  }
}
```

## 總結

CSS Grid 是建立現代網頁佈局的強大工具。它提供了：

- **二維佈局控制** - 同時控制行和列
- **靈活的尺寸定義** - fr 單位、minmax()、auto 等
- **強大的對齊功能** - 精確控制項目位置
- **響應式友好** - 輕鬆適應不同螢幕尺寸

掌握 CSS Grid，你就能建立出更靈活、更美觀的網頁佈局！