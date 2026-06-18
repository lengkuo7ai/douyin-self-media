import { Router } from 'express'
import { scriptController } from '../controllers/scriptController.js'
import { authMiddleware } from '../middleware/auth.js'

export const scriptRoutes = Router()
scriptRoutes.use(authMiddleware)

scriptRoutes.get('/', (req, res, next) => scriptController.list(req, res, next))
scriptRoutes.get('/:id', (req, res, next) => scriptController.getById(req, res, next))
scriptRoutes.post('/', (req, res, next) => scriptController.create(req, res, next))
scriptRoutes.put('/:id', (req, res, next) => scriptController.update(req, res, next))
scriptRoutes.delete('/:id', (req, res, next) => scriptController.delete(req, res, next))
