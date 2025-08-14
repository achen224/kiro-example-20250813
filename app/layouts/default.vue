<template>
  <div class="layout">
    <Navigation />
    <main class="main-content">
      <div class="container">
        <slot />
      </div>
    </main>
    <footer class="footer">
      <div class="container">
        <p>&copy; 2024 我的部落格. 使用 Nuxt v4 建立.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
// 導入導航組件
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 2rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.footer {
  background-color: #f8f9fa;
  padding: 2rem 0;
  margin-top: auto;
  border-top: 1px solid #e9ecef;
}

.footer p {
  text-align: center;
  margin: 0;
  color: #6c757d;
}

@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }
  
  .main-content {
    padding: 1rem 0;
  }
}
</style>