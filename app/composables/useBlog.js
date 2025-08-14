export const useBlog = () => {
  const getAllPosts = async () => {
    try {
      // 在 Nuxt v4 中，queryContent 需要明確導入
      const posts = await queryContent('/blog')
        .where({ published: { $ne: false } })
        .sort({ date: -1 })
        .find()
      
      return posts || []
    } catch (error) {
      console.error('載入文章列表時發生錯誤:', error)
      return []
    }
  }

  const getPostBySlug = async (slug) => {
    try {
      const post = await queryContent('/blog', slug)
        .where({ published: { $ne: false } })
        .findOne()
      
      if (!post) {
        throw createError({
          statusCode: 404,
          statusMessage: '找不到此文章'
        })
      }
      
      return post
    } catch (error) {
      console.error(`載入文章 ${slug} 時發生錯誤:`, error)
      throw error
    }
  }

  const getAllTags = async () => {
    try {
      const posts = await queryContent('/blog')
        .where({ published: { $ne: false } })
        .only(['tags'])
        .find()
      
      const allTags = (posts || [])
        .flatMap(post => post.tags || [])
        .filter((tag, index, array) => array.indexOf(tag) === index)
        .sort()
      
      return allTags
    } catch (error) {
      console.error('載入標籤列表時發生錯誤:', error)
      return []
    }
  }

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('zh-TW', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch (error) {
      console.error('日期格式化錯誤:', error)
      return dateString
    }
  }

  return {
    getAllPosts,
    getPostBySlug,
    getAllTags,
    formatDate
  }
}