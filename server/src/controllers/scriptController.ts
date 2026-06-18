import type { Response, NextFunction } from 'express'
import type { AuthRequest } from '../middleware/auth.js'
import { scriptService } from '../services/scriptService.js'

export class ScriptController {
  list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { status, video_id } = req.query
      const scripts = scriptService.list(req.userId!, {
        status: status as string | undefined,
        video_id: video_id as string | undefined,
      })
      res.json({ data: scripts })
    } catch (err) { next(err) }
  }

  getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const script = scriptService.getById(req.params.id, req.userId!)
      res.json({ data: script })
    } catch (err) { next(err) }
  }

  create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const script = scriptService.create(req.userId!, req.body)
      res.status(201).json({ data: script })
    } catch (err) { next(err) }
  }

  update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const script = scriptService.update(req.params.id, req.userId!, req.body)
      res.json({ data: script })
    } catch (err) { next(err) }
  }

  delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      scriptService.delete(req.params.id, req.userId!)
      res.json({ message: '删除成功' })
    } catch (err) { next(err) }
  }
}

export const scriptController = new ScriptController()
