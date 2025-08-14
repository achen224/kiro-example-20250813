<template>
  <div class="blog-post-page">
    <!-- 載入狀態 -->
    <div v-if="pending" class="loading-container">
      <div class="loading-spinner"></div>
      <p>載入文章中...</p>
    </div>

    <!-- 錯誤狀態 -->
    <div v-else-if="error" class="error-container">
      <div class="error-icon">❌</div>
      <h1>找不到此文章</h1>
      <p>{{ error.statusMessage || '您要找的文章不存在或已被移除' }}</p>
      <div class="error-actions">
        <NuxtLink to="/" class="back-home-btn">
          返回首頁
        </NuxtLink>
        <button @click="refresh()" class="retry-btn">
          重新載入
        </button>
      </div>
    </div>

    <!-- 文章內容 -->
    <article v-else-if="post" class="blog-post">
      <!-- 文章標題區塊 -->
      <header class="post-header">
        <div class="breadcrumb">
          <NuxtLink to="/" class="breadcrumb-link">首頁</NuxtLink>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">{{ post.title }}</span>
        </div>
        
        <h1 class="post-title">{{ post.title }}</h1>
        
        <div class="post-meta">
          <div class="meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 2V5M16 2V5M3.5 9.09H20.5M21 8.5V17C21 20 19.5 21.5 16.5 21.5H7.5C4.5 21.5 3 20 3 17V8.5C3 5.5 4.5 4 7.5 4H16.5C19.5 4 21 5.5 21 8.5Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <time :datetime="post.date">{{ formatDate(post.date) }}</time>
          </div>
          
          <div v-if="post.author" class="meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M20.5899 22C20.5899 18.13 16.7399 15 11.9999 15C7.25991 15 3.40991 18.13 3.40991 22" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>{{ post.author }}</span>
          </div>
          
          <div v-if="readingTime" class="meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>{{ readingTime }} 分鐘閱讀</span>
          </div>
        </div>
        
        <div v-if="post.tags && post.tags.length" class="post-tags">
          <span 
            v-for="tag in post.tags" 
            :key="tag" 
            class="tag"
          >
            {{ tag }}
          </span>
        </div>
        
        <div v-if="post.description" class="post-description">
          <p>{{ post.description }}</p>
        </div>
      </header>

      <!-- 文章內容 -->
      <div class="post-content">
        <ContentRenderer :value="post" class="prose" />
      </div>

      <!-- 文章底部 -->
      <footer class="post-footer">
        <div class="post-navigation">
          <NuxtLink to="/" class="back-to-list">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            返回文章列表
          </NuxtLink>
        </div>
        
        <div class="share-section">
          <h3>分享這篇文章</h3>
          <div class="share-buttons">
            <button @click="shareOnTwitter" class="share-btn twitter">
              Twitter
            </button>
            <button @click="shareOnFacebook" class="share-btn facebook">
              Facebook
            </button>
            <button @click="copyLink" class="share-btn copy">
              {{ linkCopied ? '已複製!' : '複製連結' }}
            </button>
          </div>
        </div>
      </footer>
    </article>
  </div>
</template>

<script setup>
const route = useRoute()
const { getPostBySlug, formatDate } = useBlog()

// 從路由參數取得 slug
const slug = computed(() => {
  const slugArray = route.params.slug
  return Array.isArray(slugArray) ? slugArray.join('/') : slugArray
})

// 載入文章資料
const { 
  data: post, 
  pending, 
  error, 
  refresh 
} = await useAsyncData(`blog-post-${slug.value}`, () => getPostBySlug(slug.value))

// 計算閱讀時間 (簡單估算)
const readingTime = computed(() => {
  if (!post.value?.body) return null
  
  // 簡單的字數統計和閱讀時間估算
  const content = JSON.stringify(post.value.body)
  const wordCount = content.length / 5 // 粗略估算
  const wordsPerMinute = 200 // 每分鐘閱讀字數
  const minutes = Math.ceil(wordCount / wordsPerMinute)
  
  return minutes
})

// 設定動態 meta 標籤
useHead(() => {
  if (!post.value) return {}
  
  return {
    title: `${post.value.title} - 我的部落格`,
    meta: [
      { name: 'description', content: post.value.description || '閱讀這篇精彩的部落格文章' },
      { property: 'og:title', content: post.value.title },
      { property: 'og:description', content: post.value.description || '閱讀這篇精彩的部落格文章' },
      { property: 'og:type', content: 'article' },
      { property: 'article:published_time', content: post.value.date },
      { property: 'article:author', content: post.value.author || '部落格作者' },
      { property: 'article:tag', content: post.value.tags?.join(', ') || '' }
    ]
  }
})

// 分享功能
const linkCopied = ref(false)

const shareOnTwitter = () => {
  const url = encodeURIComponent(window.location.href)
  const text = encodeURIComponent(`${post.value.title} - 我的部落格`)
  window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank')
}

const shareOnFacebook = () => {
  const url = encodeURIComponent(window.location.href)
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank')
}

const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href)
    linkCopied.value = true
    setTimeout(() => {
      linkCopied.value = false
    }, 2000)
  } catch (err) {
    console.error('複製連結失敗:', err)
  }
}

// 錯誤處理
onErrorCaptured((error) => {
  console.error('文章頁面載入錯誤:', error)
  return false
})
</script>

<style scoped>
.blog-post-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* 載入和錯誤狀態 */
.loading-container,
.error-container {
  text-align: center;
  padding: 4rem 2rem;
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

.error-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.error-container h1 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.error-container p {
  color: #6c757d;
  margin-bottom: 2rem;
}

.error-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.back-home-btn,
.retry-btn {
  padding: 0.75rem 1.5rem;
  border-radius: 0.375rem;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
}

.back-home-btn {
  background-color: #3498db;
  color: white;
}

.retry-btn {
  background-color: #6c757d;
  color: white;
}

.back-home-btn:hover,
.retry-btn:hover {
  transform: translateY(-1px);
}

/* 文章樣式 */
.blog-post {
  background-color: #ffffff;
  border-radius: 0.75rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.post-header {
  padding: 2rem 2rem 1rem;
  border-bottom: 1px solid #e9ecef;
}

.breadcrumb {
  margin-bottom: 1rem;
  font-size: 0.875rem;
  color: #6c757d;
}

.breadcrumb-link {
  color: #3498db;
  text-decoration: none;
}

.breadcrumb-link:hover {
  text-decoration: underline;
}

.breadcrumb-separator {
  margin: 0 0.5rem;
}

.breadcrumb-current {
  color: #6c757d;
}

.post-title {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  line-height: 1.2;
  font-weight: 700;
}

.post-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 1rem;
  font-size: 0.875rem;
  color: #6c757d;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.meta-item svg {
  color: #3498db;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.tag {
  background-color: #e3f2fd;
  color: #1976d2;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 500;
}

.post-description {
  background-color: #f8f9fa;
  padding: 1rem;
  border-radius: 0.5rem;
  border-left: 4px solid #3498db;
}

.post-description p {
  margin: 0;
  color: #495057;
  font-style: italic;
}

.post-content {
  padding: 2rem;
}

.post-footer {
  padding: 2rem;
  border-top: 1px solid #e9ecef;
  background-color: #f8f9fa;
}

.post-navigation {
  margin-bottom: 2rem;
}

.back-to-list {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  transition: all 0.3s ease;
  border: 1px solid #3498db;
}

.back-to-list:hover {
  background-color: #3498db;
  color: white;
  transform: translateX(-2px);
}

.share-section h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.125rem;
}

.share-buttons {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.share-btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  font-size: 0.875rem;
}

.share-btn.twitter {
  background-color: #1da1f2;
  color: white;
}

.share-btn.facebook {
  background-color: #4267b2;
  color: white;
}

.share-btn.copy {
  background-color: #6c757d;
  color: white;
}

.share-btn:hover {
  transform: translateY(-1px);
  opacity: 0.9;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .blog-post-page {
    padding: 0 0.5rem;
  }
  
  .post-header {
    padding: 1.5rem 1.5rem 1rem;
  }
  
  .post-title {
    font-size: 2rem;
  }
  
  .post-meta {
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .post-content {
    padding: 1.5rem;
  }
  
  .post-footer {
    padding: 1.5rem;
  }
  
  .share-buttons {
    justify-content: center;
  }
}

@media (max-width: 576px) {
  .post-header {
    padding: 1rem;
  }
  
  .post-title {
    font-size: 1.75rem;
  }
  
  .post-content {
    padding: 1rem;
  }
  
  .post-footer {
    padding: 1rem;
  }
  
  .error-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .back-home-btn,
  .retry-btn {
    width: 100%;
    max-width: 200px;
  }
}
</style>

<style>
/* 全域樣式用於 ContentRenderer */
.prose {
  max-width: none;
  color: #2c3e50;
  line-height: 1.7;
}

.prose h1,
.prose h2,
.prose h3,
.prose h4,
.prose h5,
.prose h6 {
  color: #2c3e50;
  font-weight: 600;
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.prose h1 {
  font-size: 2rem;
}

.prose h2 {
  font-size: 1.75rem;
}

.prose h3 {
  font-size: 1.5rem;
}

.prose p {
  margin-bottom: 1rem;
}

.prose ul,
.prose ol {
  margin-bottom: 1rem;
  padding-left: 2rem;
}

.prose li {
  margin-bottom: 0.5rem;
}

.prose blockquote {
  border-left: 4px solid #3498db;
  padding-left: 1rem;
  margin: 1.5rem 0;
  font-style: italic;
  color: #6c757d;
}

.prose code {
  background-color: #f8f9fa;
  padding: 0.2rem 0.4rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  color: #e83e8c;
}

.prose pre {
  background-color: #f8f9fa;
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
  margin: 1rem 0;
  border: 1px solid #e9ecef;
}

.prose pre code {
  background: none;
  padding: 0;
  color: #2c3e50;
}

.prose table {
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
}

.prose th,
.prose td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #e9ecef;
}

.prose th {
  background-color: #f8f9fa;
  font-weight: 600;
}

.prose img {
  max-width: 100%;
  height: auto;
  border-radius: 0.5rem;
  margin: 1rem 0;
}

.prose a {
  color: #3498db;
  text-decoration: none;
}

.prose a:hover {
  text-decoration: underline;
}
</style>