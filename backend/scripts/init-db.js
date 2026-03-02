import 'dotenv/config'
import mysql from 'mysql2/promise'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))

async function initDb() {
  const dbPort = process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306
  const useSsl = process.env.DB_SSL === 'true'
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: dbPort,
    multipleStatements: true,
    // Same SSL approach as pool: relaxed verification for dev with Aiven.
    ssl: useSsl ? { rejectUnauthorized: false } : undefined
  })
  const sql = readFileSync(join(__dirname, '..', 'schema.sql'), 'utf8')
  await connection.query(sql)
  console.log('Schema applied successfully.')
  await connection.end()
}

initDb().catch((err) => {
  console.error(err)
  process.exit(1)
})
