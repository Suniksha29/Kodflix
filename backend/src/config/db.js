import mysql from 'mysql2/promise'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const useSqlite = !process.env.DB_HOST
let sqliteDb = null
let pool = null
let sqlitePath = null

if (useSqlite) {
  const initSqlJs = (await import('sql.js')).default
  const SQL = await initSqlJs()
  const dataDir = path.join(__dirname, '..', '..', 'data')
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true })
  sqlitePath = path.join(dataDir, 'kodflix.sqlite')
  if (fs.existsSync(sqlitePath)) {
    const buf = fs.readFileSync(sqlitePath)
    sqliteDb = new SQL.Database(buf)
  } else {
    sqliteDb = new SQL.Database()
  }
  sqliteDb.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      username TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      phone TEXT,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'USER',
      created_at TEXT DEFAULT (datetime('now'))
    )
  `)
  persistSqlite()
  console.log('Using SQLite database at', sqlitePath)
} else {
  const dbPort = process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306
  const useSsl = process.env.DB_SSL === 'true'
  pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: dbPort,
    // For Aiven and other managed MySQL providers using self-signed certs,
    // we disable strict certificate verification in dev. In production,
    // you should provide the CA and set rejectUnauthorized: true.
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  })
}

function persistSqlite() {
  if (sqliteDb && sqlitePath) {
    try {
      const data = sqliteDb.export()
      fs.writeFileSync(sqlitePath, Buffer.from(data))
    } catch (e) {
      console.error('SQLite persist error:', e)
    }
  }
}

export async function query(sql, params = []) {
  if (useSqlite && sqliteDb) {
    const trimmed = sql.trimStart().toUpperCase()
    if (trimmed.startsWith('SELECT')) {
      const stmt = sqliteDb.prepare(sql)
      stmt.bind(params)
      const rows = []
      while (stmt.step()) {
        rows.push(stmt.getAsObject())
      }
      stmt.free()
      return rows
    }
    sqliteDb.run(sql, params)
    persistSqlite()
    return []
  }
  const [rows] = await pool.execute(sql, params)
  return rows
}

export default pool || sqliteDb
