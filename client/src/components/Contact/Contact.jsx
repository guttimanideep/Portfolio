import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { FiSend, FiLinkedin, FiGithub, FiTwitter, FiMail } from 'react-icons/fi'
import { SiMedium, SiDiscord } from 'react-icons/si'
import toast from 'react-hot-toast'
import { RevealWrapper } from '../UI/Divider'
import './Contact.css'

const SOCIAL_LINKS = [
  {
    icon: <FiLinkedin size={20} />,
    name: 'LinkedIn',
    handle: '',
    href: 'https://www.linkedin.com/in/gutti-manideep-3271192ba?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    color: 'accent',
  },
  {
    icon: <FiGithub size={20} />,
    name: 'GitHub',
    handle: '',
    href: 'https://github.com/guttimanideep',
    color: 'accent',
  },
  {
    icon: <SiMedium size={20} />,
    name: 'Medium',
    handle: '',
    href: 'https://medium.com/@guttimanideep',
    color: 'accent2',
  },
  {
    icon: <FiMail size={20} />,
    name: 'Email',
    handle: 'guttimanideep@email.com',
    href: 'mailto:guttimanideep@email.com',
    color: 'accent',
  },
]

export default function Contact() {
  const formRef = useRef()
  const [sending, setSending] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill all fields.')
      return
    }
    setSending(true)
    try {
      await emailjs.sendForm(
        'service_t75uvff',    
        'template_7r3o0h4', 
        formRef.current,
        'ldxO8kTi_f4mUwe1k'   
      )
      toast.success('Message sent! I\'ll get back to you soon.')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      toast.error('Failed to send. Try emailing directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="contact section-pad">
      <div className="container">
        <RevealWrapper><span className="section-label">Contact</span></RevealWrapper>
        <RevealWrapper delay={0.1}>
          <h2 className="section-title">Let's Build <span>Something</span></h2>
        </RevealWrapper>
        <RevealWrapper delay={0.15}>
          <p className="contact-intro">Have a project idea, collaboration in mind, or want to discuss an opportunity? Pick your preferred channel below or send a message directly.</p>
        </RevealWrapper>

        <div className="contact-grid">
          {/* Social Links */}
          <RevealWrapper delay={0.2}>
            <div className="social-cards">
              {SOCIAL_LINKS.map(s => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="social-card card">
                  <span className={`social-icon icon-${s.color}`}>{s.icon}</span>
                  <div className="social-info">
                    <div className="social-name">{s.name}</div>
                    <div className="social-handle">{s.handle}</div>
                  </div>
                </a>
              ))}
            </div>
          </RevealWrapper>

          {/* Contact Form */}
          <RevealWrapper delay={0.25}>
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form card">
              <h3 className="form-title">Send a Message</h3>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name" name="name" type="text"
                  placeholder="Your name"
                  value={form.name} onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email" name="email" type="email"
                  placeholder="your@email.com"
                  value={form.email} onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message" name="message"
                  placeholder="Tell me about your project or idea..."
                  rows={5}
                  value={form.message} onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={sending} style={{ width: '100%', justifyContent: 'center' }}>
                {sending ? 'Sending...' : <><FiSend size={14} /> Send Message</>}
              </button>
            </form>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}
