import type { Response, NextFunction } from 'express'
import type { AuthRequest } from '../middleware/auth.js'
import { scheduleService } from '../services/scheduleService.js'

export class ScheduleController {
  list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { month } = req.query
      const items = scheduleService.list(req.userId!, month as string | undefined)
      res.json({ data: items })
    } catch (err) { next(err) }
  }

  create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const item = scheduleService.create(req.userId!, req.body)
      res.status(201).json({ data: item })
    } catch (err) { next(err) }
  }

  update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const item = scheduleService.update(req.params.id, req.userId!, req.body)
      res.json({ data: item })
    } catch (err) { next(err) }
  }

  delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      scheduleService.delete(req.params.id, req.userId!)
      res.json({ message: '删除成功' })
    } catch (err) { next(err) }
  }
}

export const scheduleController = new ScheduleController()
