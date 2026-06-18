import { Router } from 'express'
import { videoController } from '../controllers/videoController.js'
import { authMiddleware } from '../middleware/auth.js'

export const videoRoutes = Router()
videoRoutes.use(authMiddleware)

videoRoutes.get('/', (req, res, next) => videoController.list(req, res, next))
videoRoutes.get('/:id', (req, res, next) => videoController.getById(req, res, next))
videoRoutes.post('/', (req, res, next) => videoController.create(req, res, next))
videoRoutes.put('/:id', (req, res, next) => videoController.update(req, res, next))
videoRoutes.delete('/:id', (req, res, next) => videoController.delete(req, res, next))
