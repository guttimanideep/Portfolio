import express from 'express'
import Project from '../models/Project.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

// GET all (public)
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: 1 })
    res.json(projects)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST create (protected)
router.post('/', protect, async (req, res) => {
  try {
    const project = await Project.create(req.body)
    res.status(201).json(project)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// PUT update (protected)
router.put('/:id', protect, async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(project)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// DELETE (protected)
router.delete('/:id', protect, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id)
    res.json({ message: 'Deleted' })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

export default router
