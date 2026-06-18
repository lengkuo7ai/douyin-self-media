import { Router } from 'express'
import { aiController } from '../controllers/aiController.js'
import { authMiddleware } from '../middleware/auth.js'

export const aiRoutes = Router()
aiRoutes.use(authMiddleware)

aiRoutes.post('/generate-ideas', (req, res, next) => aiController.generateIdeas(req, res, next))
aiRoutes.post('/generate-script', (req, res, next) => aiController.generateScript(req, res, next))
aiRoutes.post('/optimize-title', (req, res, next) => aiController.optimizeTitle(req, res, next))
