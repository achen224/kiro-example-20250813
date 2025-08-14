<template>
  <div class="error-page">
    <div class="error-container">
      <!-- 404 錯誤 -->
      <div v-if="error.statusCode === 404" class="error-content">
        <div class="error-illustration">
          <div class="error-number">404</div>
          <div class="error-icon">🔍</div>
        </div>
        
        <div class="error-text">
          <h1 class="error-title">找不到頁面</h1>
          <p class="error-description">
            抱歉，您要找的頁面不存在或已被移除。
            <br>
            請檢查網址是否正確，或返回首頁瀏覽其他內容。
          </p>
        </div>
        
        <div class="error-actions">
          <NuxtLink to="/" class="action-btn primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M9 22V12H15V22" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            返回首頁
          </NuxtLink>
          
          <button @click="goBack" class="action-btn secondary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            返回上頁
          </button>
        </div>
        
        <!-- 推薦內容 -->
        <div v-if="recentPosts && recentPosts.length > 0" class="suggestions">
          <h2 class="suggestions-title">或許您會感興趣</h2>
          <div class="suggestions-list">
            <NuxtLink 
              v-for="post in recentPosts" 
              :key="post._path"
              :to="`/blog/${post._path.split('/').pop()}`"
              class="suggestion-item"
            >
              <h3>{{ post.title }}</h3>
              <p>{{ post.description }}</p>
              <time>{{ formatDate(post.date) }}</time>
            </NuxtLink>
          </div>
        </div>
      </div>
      
      <!-- 其他錯誤 -->
      <div v-else class="error-content">
        <div class="error-illustration">
          <div class="error-number">{{ error.statusCode || '錯誤' }}</div>
          <div class="error-icon">⚠️</div>
        </div>
        
        <div class="error-text">
          <h1 class="error-title">發生錯誤</h1>
          <p class="error-description">
            {{ error.statusMessage || '系統發生未預期的錯誤，請稍後再試。' }}
          </p>
        </div>
        
        <div class="error-actions">
          <NuxtLink to="/" class="action-btn primary">
            返回首頁
          </NuxtLink>
          
          <button @click="refresh" class="action-btn secondary">
            重新載入
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  error: {
    type: Object,
    required: true
  }
})

// 設定錯誤頁面的 meta 標籤
useHead({
  title: `${props.error.statusCode || '錯誤'} - 我的部落格`,
  meta: [
    { name: 'description', content: '頁面發生錯誤或找不到內容' }
  ]
})

const { getLatestPosts, formatDate } = useBlog()

// 載入推薦文章 (僅在 404 錯誤時)
const { data: recentPosts } = await useAsyncData(
  'error-page-recent-posts', 
  () => props.error.statusCode === 404 ? getLatestPosts(3) : null,
  {
    default: () => null
  }
)

// 返回上一頁
const goBack = () => {
  if (window.history.length > 1) {
    window.history.back()
  } else {
    navigateTo('/')
  }
}

// 重新載入頁面
const refresh = () => {
  window.location.reload()
}

// 清除錯誤狀態 (當用戶導航離開時)
const clearError = async () => {
  await clearError()
}
</script>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem 1rem;
}

.error-container {
  background-color: #ffffff;
  border-radius: 1rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  padding: 3rem;
  max-width: 600px;
  width: 100%;
  text-align: center;
}

.error-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.error-illustration {
  position: relative;
  margin-bottom: 2rem;
}

.error-number {
  font-size: 8rem;
  font-weight: 900;
  color: #e9ecef;
  line-height: 1;
  margin-bottom: 1rem;
}

.error-icon {
  font-size: 3rem;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translate(-50%, -50%) translateY(0);
  }
  40% {
    transform: translate(-50%, -50%) translateY(-10px);
  }
  60% {
    transform: translate(-50%, -50%) translateY(-5px);
  }
}

.error-text {
  margin-bottom: 2rem;
}

.error-title {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  font-weight: 700;
}

.error-description {
  color: #6c757d;
  font-size: 1rem;
  line-height: 1.6;
  max-width: 400px;
  margin: 0 auto;
}

.error-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  font-size: 0.875rem;
}

.action-btn.primary {
  background-color: #3498db;
  color: white;
}

.action-btn.secondary {
  background-color: #6c757d;
  color: white;
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.action-btn.primary:hover {
  background-color: #2980b9;
}

.action-btn.secondary:hover {
  background-color: #5a6268;
}

.suggestions {
  width: 100%;
  text-align: left;
}

.suggestions-title {
  font-size: 1.25rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  text-align: center;
  font-weight: 600;
}

.suggestions-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.suggestion-item {
  display: block;
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 0.5rem;
  text-decoration: none;
  transition: all 0.3s ease;
  border-left: 3px solid #3498db;
}

.suggestion-item:hover {
  background-color: #e9ecef;
  transform: translateX(5px);
}

.suggestion-item h3 {
  color: #2c3e50;
  font-size: 1rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.suggestion-item p {
  color: #6c757d;
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.suggestion-item time {
  color: #adb5bd;
  font-size: 0.75rem;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .error-page {
    padding: 1rem;
  }
  
  .error-container {
    padding: 2rem 1.5rem;
  }
  
  .error-number {
    font-size: 6rem;
  }
  
  .error-title {
    font-size: 1.5rem;
  }
  
  .error-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .action-btn {
    width: 100%;
    max-width: 200px;
    justify-content: center;
  }
}

@media (max-width: 576px) {
  .error-container {
    padding: 1.5rem 1rem;
  }
  
  .error-number {
    font-size: 4rem;
  }
  
  .error-icon {
    font-size: 2rem;
  }
  
  .error-title {
    font-size: 1.25rem;
  }
  
  .error-description {
    font-size: 0.875rem;
  }
}
</style>