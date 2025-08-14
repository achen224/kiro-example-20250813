export default defineEventHandler(async (event) => {
  // 獲取所有已發布的文章
  const posts = await queryContent('blog')
    .where({ published: { $ne: false } })
    .only(['_path', 'date'])
    .sort({ date: -1 })
    .find()

  const baseUrl = 'https://myblog.example.com'
  
  // 建立 sitemap XML
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/about</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  ${posts.map(post => `
  <url>
    <loc>${baseUrl}${post._path}</loc>
    <lastmod>${new Date(post.date).toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`).join('')}
</urlset>`

  setHeader(event, 'content-type', 'application/xml')
  return sitemap
})