import express from 'express'
import Parser from 'rss-parser'

const router = express.Router()
const parser = new Parser()

router.get('/', async (req, res) => {
  try {
    const username = process.env.MEDIUM_USERNAME || 'guttimanideep'
    
    // Try direct Medium RSS first, fallback to rss2json proxy
    let posts = []
    
    try {
      const feed = await parser.parseURL(
        `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${guttimanideep}`
      )
      posts = feed.items || []
    } catch {
      const feed = await parser.parseURL(
        `https://medium.com/feed/@${guttimanideep}`
      )
      posts = feed.items || []
    }

    const result = posts.slice(0, 3).map(item => {
      // Extract thumbnail from content
      let thumbnail = ''
      const content = item['content:encoded'] || item.content || ''
      const imgMatch = content.match(/<img[^>]+src="([^"]+)"/)
      if (imgMatch) thumbnail = imgMatch[1]

      // Clean excerpt
      const plain = content.replace(/<[^>]+>/g, '').trim()
      const excerpt = plain.slice(0, 160) + (plain.length > 160 ? '...' : '')

      return {
        title: item.title,
        link: item.link || item.guid,
        pubDate: item.pubDate || item.isoDate,
        categories: item.categories || [],
        thumbnail,
        excerpt,
      }
    })

    res.json(result)
  } catch (err) {
    console.error('Blog fetch error:', err.message)
    res.status(500).json({ message: 'Failed to fetch posts', error: err.message })
  }
})

export default router
