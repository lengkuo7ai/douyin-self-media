import { Router } from 'express'
import { ideaController } from '../controllers/ideaController.js'
import { authMiddleware } from '../middleware/auth.js'

export const ideaRoutes = Router()

ideaRoutes.use(authMiddleware)

ideaRoutes.get('/', (req, res, next) => ideaController.list(req, res, next))
ideaRoutes.get('/:id', (req, res, next) => ideaController.getById(req, res, next))
ideaRoutes.post('/', (req, res, next) => ideaController.create(req, res, next))
ideaRoutes.put('/:id', (req, res, next) => ideaController.update(req, res, next))
ideaRoutes.delete('/:id', (req, res, next) => ideaController.delete(req, res, next))
