import type { Request, Response, NextFunction } from 'express'
import { z } from 'zod'
import { authService } from '../services/authService.js'
import type { AuthRequest } from '../middleware/auth.js'

const registerSchema = z.object({
  email: z.string().email('请输入有效的邮箱地址'),
  password: z.string().min(6, '密码至少6位'),
  name: z.string().min(1, '请输入昵称').max(50),
})

const loginSchema = z.object({
  email: z.string().email('请输入有效的邮箱地址'),
  password: z.string().min(1, '请输入密码'),
})

export class AuthController {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password, name } = registerSchema.parse(req.body)
      const result = authService.register(email, password, name)
      res.status(201).json(result)
    } catch (err) {
      next(err)
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = loginSchema.parse(req.body)
      const result = authService.login(email, password)
      res.json(result)
    } catch (err) {
      next(err)
    }
  }

  async me(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = authService.getMe(req.userId!)
      res.json({ user })
    } catch (err) {
      next(err)
    }
  }
}

export const authController = new AuthController()
