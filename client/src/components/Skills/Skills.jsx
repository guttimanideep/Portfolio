import { RevealWrapper } from '../UI/Divider'
import './Skills.css'

const categories = [
  {
    icon: '⚛️', name: 'Frontend',
    tags: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'HTML5/CSS3', 'Vite']
  },
  {
    icon: '🟢', name: 'Backend',
    tags: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'WebSockets', 'JWT Auth']
  },
  {
    icon: '🍃', name: 'Database',
    tags: ['MongoDB', 'Mongoose', 'PostgreSQL', 'Redis', 'Firebase', 'Supabase']
  },
  {
    icon: '🤖', name: 'AI / ML',
    tags: ['Python', 'LangChain', 'OpenAI API',  'Pandas', 'scikit-learn', 'n8n', 'HuggingFace']
  },
  {
    icon: '☁️', name: 'DevOps & Cloud',
    tags: ['Docker', 'AWS', 'Vercel', 'GitHub Actions', 'CI/CD']
  },
  {
    icon: '🛠️', name: 'Tools & Workflow',
    tags: ['Git & GitHub', 'Postman', 'Figma', 'VS Code',  'Notion']
  },
]

export default function Skills() {
  return (
    <section id="skills" className="skills section-pad">
      <div className="container">
        <RevealWrapper><span className="section-label">Tech Stack</span></RevealWrapper>
        <RevealWrapper delay={0.1}>
          <h2 className="section-title">Technologies &amp;<br /><span>Tooling</span></h2>
        </RevealWrapper>
        <div className="skills-grid">
          {categories.map((cat, i) => (
            <RevealWrapper key={cat.name} delay={i * 0.07}>
              <div className="skill-category card">
                <div className="skill-cat-icon">{cat.icon}</div>
                <div className="skill-cat-name">{cat.name}</div>
                <div className="skill-tags">
                  {cat.tags.map(t => (
                    <span key={t} className="skill-tag">{t}</span>
                  ))}
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
