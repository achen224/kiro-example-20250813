<template>
  <div class="about-page">
    <div class="hero-section">
      <h1 class="page-title">關於我的部落格</h1>
      <p class="page-subtitle">
        使用 Nuxt v4 和 Markdown 建立的現代化部落格網站
      </p>
    </div>
    
    <div class="content-section">
      <div class="about-content">
        <section class="intro-section">
          <h2>歡迎來到我的數位空間</h2>
          <p>
            這個部落格是我分享技術知識、學習心得和生活感悟的地方。
            我希望透過文字記錄自己的成長軌跡，同時也能為讀者帶來一些有價值的內容。
          </p>
          <p>
            無論你是開發者、學習者，還是單純對技術感興趣的朋友，
            都歡迎在這裡找到對你有幫助的資訊。
          </p>
        </section>
        
        <section class="tech-section">
          <h2>技術棧</h2>
          <p>這個部落格使用了以下技術建立：</p>
          
          <div class="tech-grid">
            <div class="tech-item">
              <h3>Nuxt v4</h3>
              <p>現代化的 Vue.js 全端框架，提供優秀的開發體驗和效能。</p>
            </div>
            
            <div class="tech-item">
              <h3>Vue 3</h3>
              <p>漸進式 JavaScript 框架，具有響應式資料綁定和組件化開發。</p>
            </div>
            
            <div class="tech-item">
              <h3>Nuxt Content</h3>
              <p>強大的內容管理系統，支援 Markdown 檔案和自動路由生成。</p>
            </div>
            
            <div class="tech-item">
              <h3>響應式設計</h3>
              <p>適配各種裝置尺寸，提供一致的使用者體驗。</p>
            </div>
          </div>
        </section>
        
        <section class="features-section">
          <h2>網站特色</h2>
          <ul class="features-list">
            <li>
              <strong>簡潔美觀</strong> - 專注於內容，提供清晰易讀的介面設計
            </li>
            <li>
              <strong>響應式設計</strong> - 在桌面、平板和手機上都能完美顯示
            </li>
            <li>
              <strong>快速載入</strong> - 使用靜態生成技術，確保最佳效能
            </li>
            <li>
              <strong>SEO 友善</strong> - 最佳化搜尋引擎收錄和社群媒體分享
            </li>
            <li>
              <strong>易於維護</strong> - 使用 Markdown 撰寫文章，簡單直觀
            </li>
          </ul>
        </section>
        
        <section class="contact-section">
          <h2>聯絡方式</h2>
          <p>
            如果你對網站內容有任何問題或建議，歡迎透過以下方式聯絡我：
          </p>
          
          <div class="contact-info">
            <div class="contact-item">
              <strong>Email:</strong> 
              <a href="mailto:hello@example.com">hello@example.com</a>
            </div>
            <div class="contact-item">
              <strong>GitHub:</strong> 
              <a href="https://github.com/username" target="_blank" rel="noopener">
                @username
              </a>
            </div>
          </div>
        </section>
      </div>
      
      <aside class="sidebar">
        <div class="stats-card">
          <h3>網站統計</h3>
          <div class="stat-item">
            <span class="stat-number">{{ totalPosts }}</span>
            <span class="stat-label">篇文章</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">{{ totalTags }}</span>
            <span class="stat-label">個標籤</span>
          </div>
        </div>
        
        <div class="recent-posts-card">
          <h3>最新文章</h3>
          <ul class="recent-posts-list">
            <li v-for="post in recentPosts" :key="post._path">
              <NuxtLink :to="`/blog/${post._path.split('/').pop()}`">
                {{ post.title }}
              </NuxtLink>
              <time class="post-date">{{ formatDate(post.date) }}</time>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
// 設定頁面 meta 資訊
useHead({
  title: '關於 - 我的部落格',
  meta: [
    { name: 'description', content: '了解更多關於這個部落格網站的資訊，包含技術棧、特色功能和聯絡方式。' }
  ]
})

const { getAllPosts, getLatestPosts, getAllTags, formatDate } = useBlog()

// 載入統計資料和最新文章
const { data: allPosts } = await useAsyncData('all-posts', () => getAllPosts())
const { data: recentPosts } = await useAsyncData('recent-posts', () => getLatestPosts(3))
const { data: allTags } = await useAsyncData('all-tags', () => getAllTags())

const totalPosts = computed(() => allPosts.value?.length || 0)
const totalTags = computed(() => allTags.value?.length || 0)
</script>

<style scoped>
.about-page {
  max-width: 1200px;
  margin: 0 auto;
}

.hero-section {
  text-align: center;
  padding: 3rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 1rem;
  margin-bottom: 3rem;
}

.page-title {
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: 700;
}

.page-subtitle {
  font-size: 1.25rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
}

.content-section {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 3rem;
  align-items: start;
}

.about-content {
  background-color: #ffffff;
  border-radius: 0.75rem;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.about-content section {
  margin-bottom: 3rem;
}

.about-content section:last-child {
  margin-bottom: 0;
}

.about-content h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.75rem;
}

.about-content p {
  line-height: 1.7;
  margin-bottom: 1rem;
  color: #495057;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.tech-item {
  background-color: #f8f9fa;
  padding: 1.5rem;
  border-radius: 0.5rem;
  border-left: 4px solid #3498db;
}

.tech-item h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1.125rem;
}

.tech-item p {
  font-size: 0.875rem;
  margin: 0;
  color: #6c757d;
}

.features-list {
  list-style: none;
  padding: 0;
}

.features-list li {
  padding: 0.75rem 0;
  border-bottom: 1px solid #e9ecef;
  line-height: 1.6;
}

.features-list li:last-child {
  border-bottom: none;
}

.contact-info {
  margin-top: 1rem;
}

.contact-item {
  margin-bottom: 0.75rem;
  font-size: 1rem;
}

.contact-item a {
  color: #3498db;
  text-decoration: none;
}

.contact-item a:hover {
  text-decoration: underline;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.stats-card,
.recent-posts-card {
  background-color: #ffffff;
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.stats-card h3,
.recent-posts-card h3 {
  margin-bottom: 1rem;
  color: #2c3e50;
  font-size: 1.25rem;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #e9ecef;
}

.stat-item:last-child {
  border-bottom: none;
}

.stat-number {
  font-size: 1.5rem;
  font-weight: 700;
  color: #3498db;
}

.stat-label {
  color: #6c757d;
  font-size: 0.875rem;
}

.recent-posts-list {
  list-style: none;
  padding: 0;
}

.recent-posts-list li {
  padding: 0.75rem 0;
  border-bottom: 1px solid #e9ecef;
}

.recent-posts-list li:last-child {
  border-bottom: none;
}

.recent-posts-list a {
  color: #2c3e50;
  text-decoration: none;
  font-weight: 500;
  display: block;
  margin-bottom: 0.25rem;
}

.recent-posts-list a:hover {
  color: #3498db;
}

.recent-posts-list .post-date {
  font-size: 0.75rem;
  color: #6c757d;
}

/* 響應式設計 */
@media (max-width: 992px) {
  .content-section {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .sidebar {
    order: -1;
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding: 2rem 1rem;
    margin-bottom: 2rem;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .page-subtitle {
    font-size: 1rem;
  }
  
  .about-content {
    padding: 1.5rem;
  }
  
  .tech-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .sidebar {
    flex-direction: row;
    gap: 1rem;
  }
  
  .stats-card,
  .recent-posts-card {
    flex: 1;
  }
}

@media (max-width: 576px) {
  .sidebar {
    flex-direction: column;
  }
  
  .hero-section {
    padding: 1.5rem 0.75rem;
  }
  
  .about-content {
    padding: 1rem;
  }
}
</style>