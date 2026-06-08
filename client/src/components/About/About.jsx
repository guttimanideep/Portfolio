import { RevealWrapper } from '../UI/Divider'
import './About.css'

const stats = [
  { num: '4+', label: 'Active Projects' },
  { num: 'MERN', label: 'Core Stack' },
  { num: 'AI', label: 'Automation ' },
  { num: '∞', label: 'Things to Build' },
]

export default function About() {
  return (
    <section id="about" className="about section-pad">
      <div className="container">
        <RevealWrapper><span className="section-label"> About</span></RevealWrapper>
        <RevealWrapper delay={0.1}>
          <h2 className="section-title">Build and<br /><span>Ship</span></h2>
        </RevealWrapper>

        <div className="about-grid">
          <div className="about-text">
            <RevealWrapper delay={0.15}>
              <p>I'm a full-stack developer passionate about building products at the intersection of data, intelligence, and user experience. Currently working on AI automation.</p>
            </RevealWrapper>
            <RevealWrapper delay={0.22}>
              <p>My approach: start with a real problem, architect for scale, and ship fast. Every project here reflects curiosity pushed all the way to production code.</p>
            </RevealWrapper>
            <RevealWrapper delay={0.28}>
              <p>Open to collaborations, freelance engagements, and full-time roles where engineering meets product thinking.</p>
            </RevealWrapper>
            <RevealWrapper delay={0.34}>
              <div className="about-stats">
                {stats.map(s => (
                  <div className="stat-card card" key={s.label}>
                    <div className="stat-num">{s.num}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </RevealWrapper>
          </div>

          <RevealWrapper delay={0.2} className="about-visual">
            <div className="orbit-container">
              <div className="orbit-ring orbit-ring-1"><div className="orbit-dot dot-1" /></div>
              <div className="orbit-ring orbit-ring-2"><div className="orbit-dot dot-2" /></div>
              <div className="orbit-ring orbit-ring-3"><div className="orbit-dot dot-3" /></div>
              <div className="orbit-center">C<br /></div>
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}
