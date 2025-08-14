<template>
  <div class="home-page">
    <!-- 英雄區塊 -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">歡迎來到我的部落格</h1>
        <p class="hero-description">
          分享技術知識、學習心得和生活感悟的數位空間
        </p>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-number">{{ totalPosts }}</span>
            <span class="stat-label">篇文章</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">{{ totalTags }}</span>
            <span class="stat-label">個標籤</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 文章列表區塊 -->
    <section class="posts-section">
      <div class="section-header">
        <h2 class="section-title">最新文章</h2>
        <p class="section-description">
          探索最新的技術文章和學習心得
        </p>
      </div>

      <!-- 載入狀態 -->
      <div v-if="pending" class="loading-container">
        <div class="loading-spinner"></div>
        <p>載入文章中...</p>
      </div>

      <!-- 錯誤狀態 -->
      <div v-else-if="error" class="error-container">
        <div class="error-icon">⚠️</div>
        <h3>載入文章時發生錯誤</h3>
        <p>{{ error.message || '請稍後再試' }}</p>
        <button @click="refresh()" class="retry-btn">
          重新載入
        </button>
      </div>

      <!-- 文章列表 -->
      <div v-else-if="posts && posts.length > 0" class="posts-container">
        <BlogPost 
          v-for="post in posts" 
          :key="post._path" 
          :post="post" 
        />
        
        <!-- 分頁或載入更多按鈕 (未來擴展) -->
        <div v-if="posts.length >= 10" class="load-more-container">
          <button class="load-more-btn" disabled>
            載入更多文章 (即將推出)
          </button>
        </div>
      </div>

      <!-- 空狀態 -->
      <div v-else class="empty-container">
        <div class="empty-icon">📝</div>
        <h3>還沒有文章</h3>
        <p>目前還沒有發布任何文章，請稍後再來查看。</p>
        <NuxtLink to="/about" class="about-link">
          了解更多關於這個網站
        </NuxtLink>
      </div>
    </section>

    <!-- 標籤雲區塊 -->
    <section v-if="tags && tags.length > 0" class="tags-section">
      <div class="section-header">
        <h2 class="section-title">熱門標籤</h2>
        <p class="section-description">
          按標籤瀏覽相關文章
        </p>
      </div>
      
      <div class="tags-cloud">
        <span 
          v-for="tag in tags" 
          :key="tag" 
          class="tag-item"
          @click="filterByTag(tag)"
        >
          {{ tag }}
        </span>
      </div>
    </section>
  </div>
</template>

<script setup>
// 設定頁面 meta 資訊
useHead({
  title: '我的部落格 - 首頁',
  meta: [
    { name: 'description', content: '歡迎來到我的部落格，這裡分享技術知識、學習心得和生活感悟。使用 Nuxt v4 和 Markdown 建立的現代化部落格網站。' },
    { property: 'og:title', content: '我的部落格 - 首頁' },
    { property: 'og:description', content: '分享技術知識、學習心得和生活感悟的數位空間' },
    { property: 'og:type', content: 'website' }
  ]
})

const { getAllPosts, getAllTags } = useBlog()

// 載入文章和標籤資料
const { 
  data: posts, 
  pending, 
  error, 
  refresh 
} = await useAsyncData('blog-posts', () => getAllPosts(), {
  default: () => []
})

const { data: tags } = await useAsyncData('blog-tags', () => getAllTags(), {
  default: () => []
})

// 計算統計資料
const totalPosts = computed(() => posts.value?.length || 0)
const totalTags = computed(() => tags.value?.length || 0)

// 標籤篩選功能 (未來可以擴展為實際的篩選)
const filterByTag = (tag) => {
  // 這裡可以實作標籤篩選邏輯
  // 目前只是示範，可以導航到標籤頁面或進行客戶端篩選
  console.log(`篩選標籤: ${tag}`)
  // 未來可以實作: navigateTo(`/tags/${tag}`)
}

// 錯誤處理
onErrorCaptured((error) => {
  console.error('首頁載入錯誤:', error)
  return false
})
</script>

<style scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;
}

/* 英雄區塊樣式 */
.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  border-radius: 1rem;
  margin-bottom: 3rem;
  text-align: center;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero-description {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  line-height: 1.6;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 3rem;
}

.stat-item {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.875rem;
  opacity: 0.8;
}

/* 區塊標題樣式 */
.posts-section,
.tags-section {
  margin-bottom: 3rem;
}

.section-header {
  text-align: center;
  margin-bottom: 2rem;
}

.section-title {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.section-description {
  color: #6c757d;
  font-size: 1rem;
}

/* 載入和錯誤狀態 */
.loading-container,
.error-container,
.empty-container {
  text-align: center;
  padding: 3rem 2rem;
  background-color: #f8f9fa;
  border-radius: 0.75rem;
  margin: 2rem 0;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e9ecef;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-icon,
.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.error-container h3,
.empty-container h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.error-container p,
.empty-container p {
  color: #6c757d;
  margin-bottom: 1.5rem;
}

.retry-btn,
.about-link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 0.375rem;
  border: none;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
}

.retry-btn:hover,
.about-link:hover {
  background-color: #2980b9;
  transform: translateY(-1px);
}

/* 文章容器 */
.posts-container {
  max-width: 800px;
  margin: 0 auto;
}

.load-more-container {
  text-align: center;
  margin-top: 2rem;
}

.load-more-btn {
  padding: 0.75rem 2rem;
  background-color: #6c757d;
  color: white;
  border: none;
  border-radius: 0.375rem;
  cursor: not-allowed;
  font-weight: 500;
  opacity: 0.6;
}

/* 標籤雲樣式 */
.tags-cloud {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  max-width: 800px;
  margin: 0 auto;
}

.tag-item {
  background-color: #e3f2fd;
  color: #1976d2;
  padding: 0.5rem 1rem;
  border-radius: 1.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.tag-item:hover {
  background-color: #bbdefb;
  transform: translateY(-2px);
  border-color: #1976d2;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .hero-section {
    padding: 2rem 1rem;
    margin-bottom: 2rem;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-description {
    font-size: 1rem;
  }
  
  .hero-stats {
    gap: 2rem;
  }
  
  .stat-number {
    font-size: 2rem;
  }
  
  .section-title {
    font-size: 1.5rem;
  }
  
  .loading-container,
  .error-container,
  .empty-container {
    padding: 2rem 1rem;
  }
}

@media (max-width: 576px) {
  .hero-section {
    padding: 1.5rem 0.75rem;
  }
  
  .hero-stats {
    flex-direction: column;
    gap: 1rem;
  }
  
  .tags-cloud {
    gap: 0.5rem;
  }
  
  .tag-item {
    font-size: 0.75rem;
    padding: 0.375rem 0.75rem;
  }
}
</style>