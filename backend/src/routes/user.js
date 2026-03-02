import { Router } from 'express'
import { authMiddleware } from '../middleware/auth.js'
import { query } from '../config/db.js'

const router = Router()

router.get('/me', authMiddleware, async (req, res) => {
  try {
    const [user] = await query(
      'SELECT id, full_name, username, email, role, created_at FROM users WHERE id = ?',
      [req.user.userId]
    )
    if (!user) return res.status(404).json({ error: 'User not found' })
    return res.json({ user })
  } catch (err) {
    console.error('Me error:', err)
    return res.status(500).json({ error: 'Failed to get user' })
  }
})

export default router
