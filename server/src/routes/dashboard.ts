import { Router } from 'express'
import { dashboardController } from '../controllers/dashboardController.js'
import { authMiddleware } from '../middleware/auth.js'

export const dashboardRoutes = Router()
dashboardRoutes.use(authMiddleware)

dashboardRoutes.get('/overview', (req, res, next) => dashboardController.overview(req, res, next))
dashboardRoutes.get('/trends', (req, res, next) => dashboardController.trends(req, res, next))
