import { getDb, saveDb } from '../config/database.js'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const migrationsDir = path.join(__dirname, 'migrations')

export function runMigrations() {
  const db = getDb()

  // Create meta table
  db.run(`
    CREATE TABLE IF NOT EXISTS _migrations (
      name TEXT PRIMARY KEY,
      applied_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `)

  // Get applied migrations
  const result = db.exec('SELECT name FROM _migrations')
  const applied = new Set<string>()
  if (result.length > 0) {
    const rows = result[0].values
    for (const row of rows) {
      applied.add(row[0] as string)
    }
  }

  const files = fs.readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort()

  let appliedCount = 0
  for (const file of files) {
    if (applied.has(file)) continue

    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf-8')
    console.log(`📦 Applying migration: ${file}`)

    try {
      db.run(sql)
      db.run('INSERT INTO _migrations (name) VALUES (?)', [file])
      saveDb()
      appliedCount++
    } catch (err) {
      console.error(`❌ Migration ${file} failed:`, err)
      throw err
    }
  }

  if (appliedCount > 0) {
    console.log(`✅ ${appliedCount} migration(s) applied`)
  } else {
    console.log('✅ All migrations up to date')
  }
}
