import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { FiPlus, FiTrash2, FiLogOut, FiEdit, FiSave, FiX } from 'react-icons/fi'
import './AdminPage.css'

const emptyProject = {
  num: '', icon: '🚀', title: '', status: 'wip', description: '',
  tech: '', techAccent: '', github: '', live: '', featured: false,
}

export default function AdminPage() {
  const [tab, setTab] = useState('projects')
  const [projects, setProjects] = useState([])
  const [messages, setMessages] = useState([])
  const [form, setForm] = useState(emptyProject)
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const token = localStorage.getItem('admin_token')
  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => { fetchProjects(); fetchMessages() }, [])

  const fetchProjects = () =>
    axios.get('/api/projects').then(r => setProjects(r.data)).catch(() => {})

  const fetchMessages = () =>
    axios.get('/api/messages', { headers }).then(r => setMessages(r.data)).catch(() => {})

  const handleSave = async () => {
    setLoading(true)
    const payload = {
      ...form,
      tech: form.tech.split(',').map(s => s.trim()).filter(Boolean),
      techAccent: form.techAccent.split(',').map(s => s.trim()).filter(Boolean),
    }
    try {
      if (editing) {
        await axios.put(`/api/projects/${editing}`, payload, { headers })
        toast.success('Project updated!')
      } else {
        await axios.post('/api/projects', payload, { headers })
        toast.success('Project added!')
      }
      setForm(emptyProject); setEditing(null)
      fetchProjects()
    } catch { toast.error('Save failed') }
    setLoading(false)
  }

  const handleEdit = (p) => {
    setEditing(p._id)
    setForm({ ...p, tech: (p.tech||[]).join(', '), techAccent: (p.techAccent||[]).join(', ') })
    setTab('add')
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return
    await axios.delete(`/api/projects/${id}`, { headers })
    toast.success('Deleted'); fetchProjects()
  }

  const handleDeleteMsg = async (id) => {
    await axios.delete(`/api/messages/${id}`, { headers })
    fetchMessages()
  }

  const logout = () => { localStorage.removeItem('admin_token'); navigate('/') }

  return (
    <div className="admin-page">
      <div className="admin-sidebar">
        <div className="admin-logo">DEV<span>.</span>SPACE</div>
        <nav className="admin-nav">
          {['projects', 'add', 'messages'].map(t => (
            <button key={t} className={`admin-nav-btn ${tab === t ? 'active' : ''}`}
              onClick={() => { setTab(t); if (t !== 'add') { setEditing(null); setForm(emptyProject) } }}>
              {t === 'projects' ? '📂 Projects' : t === 'add' ? '➕ Add Project' : '📨 Messages'}
            </button>
          ))}
        </nav>
        <button className="admin-logout" onClick={logout}><FiLogOut size={14} /> Logout</button>
      </div>

      <div className="admin-main">
        {/* Projects List */}
        {tab === 'projects' && (
          <div>
            <div className="admin-header">
              <h2>Projects <span className="badge">{projects.length}</span></h2>
              <button className="btn btn-primary" onClick={() => setTab('add')}>
                <FiPlus size={14} /> Add New
              </button>
            </div>
            <div className="admin-project-list">
              {projects.map(p => (
                <div key={p._id} className="admin-project-item">
                  <span className="api-icon">{p.icon}</span>
                  <div className="api-info">
                    <div className="api-title">{p.title}</div>
                    <div className="api-status">{p.status}</div>
                  </div>
                  <div className="api-actions">
                    <button className="icon-btn" onClick={() => handleEdit(p)}><FiEdit size={15} /></button>
                    <button className="icon-btn danger" onClick={() => handleDelete(p._id)}><FiTrash2 size={15} /></button>
                  </div>
                </div>
              ))}
              {projects.length === 0 && <p className="admin-empty">No projects yet. Add one!</p>}
            </div>
          </div>
        )}

        {/* Add / Edit */}
        {tab === 'add' && (
          <div>
            <div className="admin-header">
              <h2>{editing ? 'Edit Project' : 'New Project'}</h2>
              {editing && <button className="btn btn-ghost" onClick={() => { setEditing(null); setForm(emptyProject) }}>
                <FiX size={14} /> Cancel
              </button>}
            </div>
            <div className="admin-form">
              {[
                { label: 'Title', key: 'title', placeholder: 'Ledgerly' },
                { label: 'Icon (emoji)', key: 'icon', placeholder: '📊' },
                { label: 'Project # (e.g. 01)', key: 'num', placeholder: '01' },
                { label: 'GitHub URL', key: 'github', placeholder: 'https://github.com/...' },
                { label: 'Live URL', key: 'live', placeholder: 'https://...' },
                { label: 'Tech (comma separated)', key: 'tech', placeholder: 'React, Node.js, MongoDB' },
                { label: 'Accent Tech (comma separated)', key: 'techAccent', placeholder: 'React, Node.js' },
              ].map(f => (
                <div className="form-group" key={f.key}>
                  <label>{f.label}</label>
                  <input type="text" placeholder={f.placeholder}
                    value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
                </div>
              ))}
              <div className="form-group">
                <label>Status</label>
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                  {['active', 'wip', 'ideation', 'completed', 'internship'].map(s =>
                    <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows={4} placeholder="Project description..."
                  value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="form-group-check">
                <input type="checkbox" id="featured" checked={form.featured}
                  onChange={e => setForm({ ...form, featured: e.target.checked })} />
                <label htmlFor="featured">Featured project</label>
              </div>
              <button className="btn btn-primary" onClick={handleSave} disabled={loading}>
                <FiSave size={14} /> {loading ? 'Saving...' : editing ? 'Update Project' : 'Save Project'}
              </button>
            </div>
          </div>
        )}

        {/* Messages */}
        {tab === 'messages' && (
          <div>
            <div className="admin-header">
              <h2>Messages <span className="badge">{messages.length}</span></h2>
            </div>
            {messages.map(m => (
              <div key={m._id} className="admin-message">
                <div className="msg-meta">
                  <strong>{m.name}</strong>
                  <span>{m.email}</span>
                  <span className="msg-date">{new Date(m.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="msg-body">{m.message}</p>
                <button className="icon-btn danger" onClick={() => handleDeleteMsg(m._id)}><FiTrash2 size={14} /></button>
              </div>
            ))}
            {messages.length === 0 && <p className="admin-empty">No messages yet.</p>}
          </div>
        )}
      </div>
    </div>
  )
}
