import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
  num: String,
  icon: { type: String, default: '🚀' },
  title: { type: String, required: true },
  status: { type: String, enum: ['active', 'wip', 'ideation', 'completed', 'internship'], default: 'wip' },
  description: String,
  tech: [String],
  techAccent: [String],
  github: String,
  live: String,
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true })

export default mongoose.model('Project', projectSchema)
