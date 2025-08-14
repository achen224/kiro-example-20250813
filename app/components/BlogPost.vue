<template>
  <article class="blog-post-card">
    <div class="post-header">
      <h2 class="post-title">
        <NuxtLink :to="`/blog/${post._path.split('/').pop()}`" class="title-link">
          {{ post.title }}
        </NuxtLink>
      </h2>
      <div class="post-meta">
        <time class="post-date" :datetime="post.date">
          {{ formatDate(post.date) }}
        </time>
        <span v-if="post.author" class="post-author">
          由 {{ post.author }} 撰寫
        </span>
      </div>
    </div>
    
    <div class="post-content">
      <p class="post-description">
        {{ post.description || generateExcerpt(post.body?.children) }}
      </p>
      
      <div v-if="post.tags && post.tags.length" class="post-tags">
        <span 
          v-for="tag in post.tags" 
          :key="tag" 
          class="tag"
        >
          {{ tag }}
        </span>
      </div>
    </div>
    
    <div class="post-footer">
      <NuxtLink 
        :to="`/blog/${post._path.split('/').pop()}`" 
        class="read-more-btn"
      >
        閱讀更多
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </NuxtLink>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({
  post: {
    type: Object,
    required: true
  }
})

const { formatDate, generateExcerpt } = useBlog()
</script>

<style scoped>
.blog-post-card {
  background-color: #ffffff;
  border-radius: 0.75rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  margin-bottom: 2rem;
  transition: all 0.3s ease;
  border: 1px solid #e9ecef;
}

.blog-post-card:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.post-header {
  margin-bottom: 1.5rem;
}

.post-title {
  margin: 0 0 0.75rem 0;
  font-size: 1.5rem;
  line-height: 1.3;
}

.title-link {
  color: #2c3e50;
  text-decoration: none;
  transition: color 0.3s ease;
}

.title-link:hover {
  color: #3498db;
}

.post-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.875rem;
  color: #6c757d;
}

.post-date {
  font-weight: 500;
}

.post-author {
  position: relative;
}

.post-author::before {
  content: '•';
  margin-right: 0.5rem;
  color: #dee2e6;
}

.post-content {
  margin-bottom: 1.5rem;
}

.post-description {
  color: #495057;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background-color: #e3f2fd;
  color: #1976d2;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.tag:hover {
  background-color: #bbdefb;
  transform: scale(1.05);
}

.post-footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.read-more-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.read-more-btn:hover {
  background-color: #3498db;
  color: #ffffff;
  transform: translateX(2px);
}

.read-more-btn svg {
  transition: transform 0.3s ease;
}

.read-more-btn:hover svg {
  transform: translateX(2px);
}

/* 響應式設計 */
@media (max-width: 768px) {
  .blog-post-card {
    padding: 1.5rem;
    margin-bottom: 1.5rem;
  }
  
  .post-title {
    font-size: 1.25rem;
  }
  
  .post-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
  
  .post-author::before {
    display: none;
  }
  
  .post-tags {
    margin-top: 0.75rem;
  }
  
  .post-footer {
    justify-content: center;
    margin-top: 1rem;
  }
}

@media (max-width: 480px) {
  .blog-post-card {
    padding: 1rem;
  }
  
  .post-title {
    font-size: 1.125rem;
  }
  
  .read-more-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>