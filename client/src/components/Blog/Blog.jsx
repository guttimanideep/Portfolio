import { useEffect, useState } from 'react'
import { FiExternalLink, FiClock } from 'react-icons/fi'
import { RevealWrapper } from '../UI/Divider'
import './Blog.css'

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  const MEDIUM_URL = 'https://medium.com/@guttimanideep'
  const RSS_URL = `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@guttimanideep`

  useEffect(() => {
    fetch(RSS_URL)
      .then(res => res.json())
      .then(data => {
        if (data.items) {
          setPosts(data.items.slice(0, 3))
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <section id="blog" className="blog section-pad">
      <div className="container">
        <RevealWrapper><span className="section-label">Blog</span></RevealWrapper>
        <RevealWrapper delay={0.1}>
          <div className="blog-header">
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Writing &amp; <span>Thoughts</span>
            </h2>
            <a href={MEDIUM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <FiExternalLink size={14} /> All Posts on Medium
            </a>
          </div>
        </RevealWrapper>

        {loading && (
          <div className="blog-loading">
            {[1,2,3].map(n => <div key={n} className="blog-skeleton" />)}
          </div>
        )}

        {!loading && posts.length === 0 && (
          <RevealWrapper delay={0.2}>
            <div className="blog-empty">
              <p>Posts coming soon — follow on <a href={MEDIUM_URL} target="_blank" rel="noopener noreferrer">Medium</a> for updates.</p>
            </div>
          </RevealWrapper>
        )}

        {!loading && posts.length > 0 && (
          <div className="blog-grid">
            {posts.map((post, i) => (
              <RevealWrapper key={post.link || i} delay={i * 0.1}>
                <a href={post.link} target="_blank" rel="noopener noreferrer" className="blog-card card">
                  {post.thumbnail && (
                    <div className="blog-thumb">
                      <img src={post.thumbnail} alt={post.title} loading="lazy" />
                    </div>
                  )}
                  <div className="blog-body">
                    {post.categories?.[0] && (
                      <span className="blog-tag">{post.categories[0]}</span>
                    )}
                    <h3 className="blog-title">{post.title}</h3>
                    <p className="blog-excerpt">
                      {post.description?.replace(/<[^>]+>/g, '').slice(0, 160)}...
                    </p>
                    <div className="blog-meta">
                      <span>
                        <FiClock size={11} /> {post.pubDate ? new Date(post.pubDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}
                      </span>
                      <span className="blog-read">Read →</span>
                    </div>
                  </div>
                </a>
              </RevealWrapper>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}