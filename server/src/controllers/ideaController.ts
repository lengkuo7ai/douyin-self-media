import type { Response, NextFunction } from 'express'
import type { AuthRequest } from '../middleware/auth.js'
import { ideaService } from '../services/ideaService.js'

export class IdeaController {
  list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { category, status, search } = req.query
      const ideas = ideaService.list(req.userId!, {
        category: category as string | undefined,
        status: status as string | undefined,
        search: search as string | undefined,
      })
      res.json({ data: ideas })
    } catch (err) {
      next(err)
    }
  }

  getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const idea = ideaService.getById(req.params.id, req.userId!)
      res.json({ data: idea })
    } catch (err) {
      next(err)
    }
  }

  create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const idea = ideaService.create(req.userId!, req.body)
      res.status(201).json({ data: idea })
    } catch (err) {
      next(err)
    }
  }

  update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const idea = ideaService.update(req.params.id, req.userId!, req.body)
      res.json({ data: idea })
    } catch (err) {
      next(err)
    }
  }

  delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      ideaService.delete(req.params.id, req.userId!)
      res.json({ message: '删除成功' })
    } catch (err) {
      next(err)
    }
  }
}

export const ideaController = new IdeaController()
