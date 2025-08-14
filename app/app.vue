<template>
  <div id="app">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
// 設定全域 meta 標籤
useHead({
  title: '我的部落格',
  meta: [
    { name: 'description', content: '使用 Nuxt v4 和 Markdown 建立的現代化部落格' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
  ]
})
</script>

<style>
/* 全域樣式將在 main.css 中定義 */
</style>