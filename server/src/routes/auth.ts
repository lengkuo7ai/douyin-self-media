import { Router } from 'express'
import { authController } from '../controllers/authController.js'
import { authMiddleware } from '../middleware/auth.js'

export const authRoutes = Router()

authRoutes.post('/register', (req, res, next) => authController.register(req, res, next))
authRoutes.post('/login', (req, res, next) => authController.login(req, res, next))
authRoutes.get('/me', authMiddleware, (req, res, next) => authController.me(req, res, next))
