import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

export function Divider() {
  return <div className="divider" style={{ margin: '0 auto' }} />
}

export function RevealWrapper({ children, delay = 0, className = '' }) {
  const { ref, inView } = useInView({ threshold: 0.12, triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StatusBadge({ status }) {
  const map = {
    active: { label: 'Active Dev', cls: 'status-live' },
    wip: { label: 'In Progress', cls: 'status-wip' },
    internship: { label: 'Internship', cls: 'status-internship' },
    completed: { label: 'Completed', cls: 'status-done' },
    ideation: { label: 'Ideation → Build', cls: 'status-wip' },
  }
  const s = map[status] || map.wip
  return (
    <span className={`status-badge ${s.cls}`}>
      <span className="status-dot" />
      {s.label}
    </span>
  )
}
