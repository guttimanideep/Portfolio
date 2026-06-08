import { motion } from 'framer-motion'
import { FiArrowDown } from 'react-icons/fi'
import './Hero.css'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }
})

export default function Hero() {
  const scrollDown = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-inner">

        <motion.span className="hero-badge" {...fadeUp(0)}>
           Available for Opportunities
        </motion.span>

        <motion.h1 className="hero-name" {...fadeUp(0.15)}>
          {}
          MANIDEEP <span className="gradient-text"></span>
        </motion.h1>

        <motion.p className="hero-title" {...fadeUp(0.28)}>
          Full Stack Developer &nbsp;·&nbsp; Engineer &nbsp;·&nbsp; AI &amp; Automation
        </motion.p>

        <motion.p className="hero-desc" {...fadeUp(0.4)}>
          Building intelligent, scalable systems — from finance dashboards to process
          intelligence engines. Code that ships, products that matter.
        </motion.p>

        <motion.div className="hero-cta" {...fadeUp(0.52)}>
          <button className="btn btn-primary" onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}>
            View Projects
          </button>
          <button className="btn btn-ghost" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
            C0ntact
          </button>
        </motion.div>

        <motion.div className="hero-tech-row" {...fadeUp(0.65)}>
          {['React', 'Node.js', 'MongoDB', 'Express', 'Python', 'AI/ML'].map(t => (
            <span key={t} className="tech-pill">{t}</span>
          ))}
        </motion.div>

      </div>

      <button className="hero-scroll" onClick={scrollDown} aria-label="Scroll down">
        <div className="scroll-line" />
        <FiArrowDown size={14} />
      </button>
    </section>
  )
}
