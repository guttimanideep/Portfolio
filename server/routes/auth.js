import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const router = express.Router()

router.post('/login', async (req, res) => {
  const { email, password } = req.body

  // ── EDIT: Set ADMIN_EMAIL and ADMIN_PASSWORD_HASH in your .env ──
  // To generate hash: node -e "const b=require('bcryptjs');console.log(b.hashSync('yourpassword',10))"
  const isEmailMatch = email === process.env.ADMIN_EMAIL
  const isPasswordMatch = await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH || '')

  if (!isEmailMatch || !isPasswordMatch) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '7d' })
  res.json({ token })
})

export default router
