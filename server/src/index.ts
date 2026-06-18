import { createApp } from './app.js'
import { config } from './config/env.js'
import { initDatabase } from './config/database.js'
import { runMigrations } from './database/migrate.js'

async function start() {
  // Initialize the database (load WASM + existing DB file)
  await initDatabase()

  // Run database migrations
  runMigrations()

  const app = createApp()

  app.listen(config.port, () => {
    console.log(`🚀 Server running on http://localhost:${config.port}`)
    console.log(`📋 Health check: http://localhost:${config.port}/api/health`)
    if (!config.anthropicApiKey) {
      console.warn('⚠️  ANTHROPIC_API_KEY not set — AI features will be unavailable')
    }
  })
}

start().catch((err) => {
  console.error('❌ Failed to start server:', err)
  process.exit(1)
})
