import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { query } from '../config/db.js'

const JWT_SECRET = process.env.JWT_SECRET
const SALT_ROUNDS = 10
const COOKIE_MAX_AGE = 86400 // 1 day in seconds
const isProduction = process.env.NODE_ENV === 'production'

function setTokenCookie(res, token) {
  res.cookie('token', token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    maxAge: COOKIE_MAX_AGE * 1000
  })
}

export async function signup(req, res) {
  try {
    const { full_name, username, email, phone, password } = req.body
    if (!full_name || !username || !email || !password) {
      return res.status(400).json({ error: 'full_name, username, email and password are required' })
    }

    const existing = await query(
      'SELECT id FROM users WHERE username = ? OR email = ?',
      [username, email]
    )
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Username or email already exists' })
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS)
    await query(
      'INSERT INTO users (full_name, username, email, phone, password, role) VALUES (?, ?, ?, ?, ?, ?)',
      [full_name, username, email, phone || null, hashedPassword, 'USER']
    )
    const [user] = await query('SELECT id, username, email FROM users WHERE username = ?', [username])
    return res.status(201).json({
      message: 'Registration successful',
      user: { id: user.id, username: user.username, email: user.email }
    })
  } catch (err) {
    console.error('Signup error:', err)
    const message = getSignupErrorMessage(err)
    return res.status(500).json({ error: message })
  }
}

function getSignupErrorMessage(err) {
  const code = err?.code
  const msg = err?.message || ''
  if (code === 'ECONNREFUSED' || code === 'ENOTFOUND') {
    return 'Cannot reach database. Check DB_HOST and that MySQL is running.'
  }
  if (code === 'ER_ACCESS_DENIED_ERROR' || code === 'ER_DBACCESS_DENIED_ERROR') {
    return 'Database access denied. Check DB_USER and DB_PASSWORD in backend .env.'
  }
  if (code === 'ER_BAD_DB_ERROR' || msg.includes('Unknown database')) {
    return 'Database not found. Check DB_NAME in backend .env.'
  }
  if (code === 'ER_NO_SUCH_TABLE' || msg.includes("doesn't exist")) {
    return "Users table missing. Run backend/schema.sql on your MySQL database."
  }
  if (code === 'ER_DUP_ENTRY' || (msg && msg.includes('UNIQUE constraint failed'))) {
    return 'Username or email already exists.'
  }
  return 'Registration failed. Check backend logs for details.'
}

export async function login(req, res) {
  try {
    const { username, password } = req.body
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' })
    }

    const users = await query(
      'SELECT id, username, password, role FROM users WHERE username = ?',
      [username]
    )
    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid username or password' })
    }

    const user = users[0]
    const valid = await bcrypt.compare(password, user.password)
    if (!valid) {
      return res.status(401).json({ error: 'Invalid username or password' })
    }

    const token = jwt.sign(
      { userId: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '1d' }
    )
    setTokenCookie(res, token)
    return res.status(200).json({
      user: { id: user.id, username: user.username, role: user.role }
    })
  } catch (err) {
    console.error('Login error:', err)
    return res.status(500).json({ error: 'Login failed' })
  }
}

export async function logout(req, res) {
  res.cookie('token', '', {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    maxAge: 0
  })
  return res.status(200).json({ message: 'Logged out' })
}
