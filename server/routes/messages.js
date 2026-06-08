import express from 'express'
import Message from '../models/Message.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

// POST new message (public — from contact form)
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body
    if (!name || !email || !message) return res.status(400).json({ message: 'All fields required' })
    const msg = await Message.create({ name, email, message })
    res.status(201).json(msg)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET all messages (admin only)
router.get('/', protect, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 })
    res.json(messages)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// DELETE message (admin only)
router.delete('/:id', protect, async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id)
    res.json({ message: 'Deleted' })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

export default router
