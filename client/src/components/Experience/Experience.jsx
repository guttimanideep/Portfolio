import { RevealWrapper } from '../UI/Divider'
import './Experience.css'

const timeline = [
  {
    id: 1,
    date: '2026 — Internship',
    role: 'Process Mining Intern',
    company: '[ Tech Mahindra ]',  
    desc: 'Exposure to real-world process intelligence workflows. Despite structural challenges in the engagement, gained understanding of event log formats, SQL, and conformance checking — which directly inspired the Process Mining Engine project.',
    tags: ['SQL', 'Python', 'BPMN', 'Process Intelligence'],
    color: 'accent2',
  },
  {
    id: 2,
    date: '2025',
    role: ' AI-ML Virtual Internship',
    company: '[ Google ]',  
    desc: 'Core coursework in data structures, algorithms, databases, and software engineering. Supplemented with self-learning across the modern web stack, AI/ML tooling, and cloud infrastructure.',
    tags: ['PyTorch', 'Matplotlib', 'Machine Learning', 'Python'],
    color: 'silver',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="experience section-pad">
      <div className="container">
        <RevealWrapper><span className="section-label"> Experience</span></RevealWrapper>
        <RevealWrapper delay={0.1}>
          <h2 className="section-title">Journey <span>So Far</span></h2>
        </RevealWrapper>

        <div className="timeline">
          {timeline.map((item, i) => (
            <RevealWrapper key={item.id} delay={i * 0.12}>
              <div className="timeline-item">
                <div className={`timeline-dot dot-${item.color}`} />
                <div className="timeline-content card">
                  <div className="tl-date">{item.date}</div>
                  <h3 className="tl-role">{item.role}</h3>
                  <div className="tl-company">{item.company}</div>
                  <p className="tl-desc">{item.desc}</p>
                  <div className="tl-tags">
                    {item.tags.map(t => <span key={t} className="skill-tag">{t}</span>)}
                  </div>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
