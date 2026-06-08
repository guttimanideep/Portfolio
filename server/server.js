import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import projectRoutes from './routes/projects.js'
import authRoutes from './routes/auth.js'
import messageRoutes from './routes/messages.js'
import blogRoutes from './routes/blog.js'

dotenv.config()
connectDB()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}))
app.use(express.json())

// Routes
app.use('/api/projects', projectRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/messages', messageRoutes)
app.use('/api/blog', blogRoutes)

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date() }))

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`))
