import { blogArticles, isArticlePublished } from '~/data/articles'
import { companyConfig } from '~/config/company'

export default defineEventHandler((event) => {
  const baseUrl = companyConfig.siteUrl
  const now = new Date()
  const published = blogArticles.filter((article) => isArticlePublished(article, now))

  const urls = [
    {
      loc: `${baseUrl}/`,
      lastmod: now.toISOString().split('T')[0],
      changefreq: 'weekly',
      priority: '1.0',
    },
    {
      loc: `${baseUrl}/blog`,
      lastmod: now.toISOString().split('T')[0],
      changefreq: 'daily',
      priority: '0.9',
    },
    ...published.map((article) => ({
      loc: `${baseUrl}/blog/${article.slug}`,
      lastmod: article.publishedAt.split('T')[0],
      changefreq: 'monthly',
      priority: '0.8',
    })),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return xml
})
