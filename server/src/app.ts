import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { routes } from './routes/index.js'
import { errorHandler } from './middleware/errorHandler.js'

export function createApp() {
  const app = express()

  // Middleware
  app.use(helmet({ contentSecurityPolicy: false }))
  app.use(cors())
  app.use(morgan('dev'))
  app.use(express.json())

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() })
  })

  // API routes
  app.use('/api', routes)

  // Error handler
  app.use(errorHandler)

  return app
}
