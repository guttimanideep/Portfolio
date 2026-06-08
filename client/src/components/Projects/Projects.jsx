import { useEffect, useState } from 'react'
import axios from 'axios'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { RevealWrapper, StatusBadge } from '../UI/Divider'
import './Projects.css'

const STATIC_PROJECTS = [
  {
    _id: '1',
    num: '01',
    icon: '📊',
    title: 'Ledgerly',
    status: 'ideation',
    description: 'A smart personal finance and accounting dashboard. Real-time expense tracking, budget forecasting, automated categorization using AI, and visual P&L reports for freelancers and small businesses.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express', 'Chart.js', 'Plaid API', 'OpenAI', 'JWT'],
    techAccent: ['React.js', 'Node.js', 'MongoDB', 'OpenAI'],
    github: 'https://github.com/YOUR-USERNAME/ledgerly',
    live: '',
    featured: true,
  },
  {
    _id: '2',
    num: '02',
    icon: '🔬',
    title: 'Process Mining Engine',
    status: 'ideation',
    description: 'Built from learnings during a process mining internship. An event log analysis tool that discovers, monitors and improves real processes — with BPMN visualization, conformance checking, and bottleneck detection.',
    tech: ['Python', 'PM4Py', 'Pandas', 'React.js', 'D3.js', 'FastAPI', 'PostgreSQL'],
    techAccent: ['Python', 'PM4Py', 'D3.js'],
    github: 'https://github.com/YOUR-USERNAME/process-mining',
    live: '',
    featured: false,
  },
  {
    _id: '3',
    num: '03',
    icon: '🏎️',
    title: 'F1 Analytics Platform',
    status: 'ideation',
    description: 'Formula 1 telemetry dashboard with live & historical race data — lap time comparisons, pit stop strategies, tyre degradation models, and driver performance heatmaps for fans and analysts.',
    tech: ['React.js', 'FastF1 API', 'Recharts', 'Python', 'Node.js', 'MongoDB', 'WebSockets'],
    techAccent: ['React.js', 'FastF1 API', 'WebSockets'],
    github: 'https://github.com/YOUR-USERNAME/f1-analytics',
    live: '',
    featured: false,
  },
  {
    _id: '4',
    num: '04',
    icon: '🤖',
    title: 'AI Automation / E-Commerce Suite',
    status: 'ideation',
    description: 'Two directions explored: an AI workflow automation platform with agentic pipelines and LLM-powered triggers, or a full-stack e-commerce engine with AI recommendations, inventory management, and analytics.',
    tech: ['LangChain', 'OpenAI', 'n8n', 'Next.js', 'Stripe', 'MongoDB', 'Redis', 'Docker'],
    techAccent: ['LangChain', 'OpenAI', 'n8n'],
    github: '',
    live: '',
    featured: true,
  },
]

export default function Projects() {
  const [projects, setProjects] = useState(STATIC_PROJECTS)

  useEffect(() => {
    axios.get('/api/projects').then(res => {
      if (res.data?.length) setProjects(res.data)
    }).catch(() => {/* use static data */})
  }, [])

  return (
    <section id="projects" className="projects section-pad">
      <div className="container">
        <RevealWrapper><span className="section-label"> Projects</span></RevealWrapper>
        <RevealWrapper delay={0.1}>
          <h2 className="section-title">Things I've Built &amp;<br /><span>Things I'm Building</span></h2>
        </RevealWrapper>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <RevealWrapper key={p._id} delay={i * 0.1}>
              <div className={`project-card card ${p.featured ? 'featured' : ''}`}>
                <div className="project-num">{p.num || String(i + 1).padStart(2, '0')}</div>

                <div className="project-top">
                  <span className="project-icon">{p.icon}</span>
                  <StatusBadge status={p.status} />
                </div>

                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>

                <div className="project-tech">
                  {(p.tech || []).map(t => (
                    <span key={t} className={`tech-chip ${(p.techAccent||[]).includes(t) ? 'accent' : ''}`}>{t}</span>
                  ))}
                </div>

                <div className="project-links">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="proj-link">
                      <FiGithub size={13} /> GitHub
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="proj-link">
                      <FiExternalLink size={13} /> Live Demo
                    </a>
                  )}
                  {!p.github && !p.live && (
                    <span className="proj-link muted">Coming Soon</span>
                  )}
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
