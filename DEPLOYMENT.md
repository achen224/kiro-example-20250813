# 部署指南

## 建置選項

### 1. 靜態生成 (推薦)
```bash
# 生成靜態檔案
npm run generate

# 預覽生成的靜態網站
npm run preview
```

生成的檔案會在 `.output/public/` 目錄中，可以直接部署到任何靜態託管服務。

### 2. 伺服器端渲染
```bash
# 建置應用程式
npm run build

# 啟動生產伺服器
npm start
```

## 部署平台

### Netlify
1. 連接 Git 儲存庫
2. 建置命令：`npm run generate`
3. 發布目錄：`.output/public`

### Vercel
1. 連接 Git 儲存庫
2. 框架預設：Nuxt.js
3. 自動偵測建置設定

### GitHub Pages
1. 使用 GitHub Actions
2. 建置命令：`npm run generate`
3. 部署 `.output/public` 目錄

### 自訂伺服器
1. 建置：`npm run build`
2. 複製 `.output` 目錄到伺服器
3. 執行：`node .output/server/index.mjs`

## 環境變數

複製 `.env.example` 為 `.env` 並設定適當的值：

```bash
cp .env.example .env
```

## 效能最佳化

### 圖片最佳化
- 使用 WebP 格式
- 適當的圖片尺寸
- 延遲載入

### 快取策略
- 靜態資源快取：1 年
- HTML 快取：1 小時
- API 快取：依需求設定

### CDN 配置
建議使用 CDN 來加速靜態資源載入。