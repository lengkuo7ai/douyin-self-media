import type { Response, NextFunction } from 'express'
import { z } from 'zod'
import type { AuthRequest } from '../middleware/auth.js'
import { aiService } from '../services/aiService.js'

const ideasSchema = z.object({
  topic: z.string().min(1, '请输入话题'),
  niche: z.string().min(1, '请输入细分领域'),
  count: z.number().min(1).max(10).default(5),
})

const scriptSchema = z.object({
  topic: z.string().min(1, '请输入主题'),
  style: z.string().min(1, '请选择风格'),
  duration: z.number().min(15).max(300).default(60),
  keywords: z.array(z.string()).optional(),
})

const titleSchema = z.object({
  title: z.string().min(1, '请输入标题'),
  niche: z.string().min(1, '请输入领域'),
})

export class AIController {
  async generateIdeas(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const input = ideasSchema.parse(req.body)
      const ideas = await aiService.generateContentIdeas(input)
      res.json({ data: ideas })
    } catch (err: any) {
      if (err.message?.includes('AI 功能未配置')) {
        return res.status(503).json({ error: 'AI 功能未配置，请先设置 ANTHROPIC_API_KEY' })
      }
      next(err)
    }
  }

  async generateScript(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const input = scriptSchema.parse(req.body)
      const script = await aiService.generateScript(input)
      res.json({ data: script })
    } catch (err: any) {
      if (err.message?.includes('AI 功能未配置')) {
        return res.status(503).json({ error: 'AI 功能未配置，请先设置 ANTHROPIC_API_KEY' })
      }
      next(err)
    }
  }

  async optimizeTitle(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const input = titleSchema.parse(req.body)
      const result = await aiService.optimizeTitle(input)
      res.json({ data: result })
    } catch (err: any) {
      if (err.message?.includes('AI 功能未配置')) {
        return res.status(503).json({ error: 'AI 功能未配置，请先设置 ANTHROPIC_API_KEY' })
      }
      next(err)
    }
  }
}

export const aiController = new AIController()
