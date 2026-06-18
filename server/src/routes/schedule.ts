import { Router } from 'express'
import { scheduleController } from '../controllers/scheduleController.js'
import { authMiddleware } from '../middleware/auth.js'

export const scheduleRoutes = Router()
scheduleRoutes.use(authMiddleware)

scheduleRoutes.get('/', (req, res, next) => scheduleController.list(req, res, next))
scheduleRoutes.post('/', (req, res, next) => scheduleController.create(req, res, next))
scheduleRoutes.put('/:id', (req, res, next) => scheduleController.update(req, res, next))
scheduleRoutes.delete('/:id', (req, res, next) => scheduleController.delete(req, res, next))
