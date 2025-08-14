// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-08-13',
  devtools: { enabled: true },
  
  // 模組配置
  modules: [
    '@nuxt/content'
  ],
  
  // 全域樣式
  css: [
    '~/assets/css/main.css'
  ],
  
  // Nuxt Content 配置
  content: {
    highlight: {
      theme: 'github-light'
    }
  },
  
  // 自動導入配置
  imports: {
    global: true
  },
  
  // 應用程式配置
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: '我的部落格',
      meta: [
        { name: 'description', content: '使用 Nuxt v4 和 Markdown 建立的現代化部落格網站，分享技術知識、學習心得和生活感悟。' },
        { name: 'keywords', content: 'Nuxt, Vue, Markdown, 部落格, 技術, 開發' },
        { name: 'author', content: '部落格作者' },
        { property: 'og:site_name', content: '我的部落格' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'zh_TW' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@myblog' },
        { name: 'theme-color', content: '#3498db' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'canonical', href: 'https://myblog.example.com' }
      ]
    }
  },
  
  // 靜態生成配置
  nitro: {
    prerender: {
      routes: ['/robots.txt', '/sitemap.xml'],
      crawlLinks: true
    },
    compressPublicAssets: true
  },
  
  // 實驗性功能
  experimental: {
    payloadExtraction: false
  },
  
  // 建置最佳化
  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['vue']
          }
        }
      }
    }
  },
  
  // 路由配置
  router: {
    options: {
      strict: false
    }
  }
})
