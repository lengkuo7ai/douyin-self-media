import type { Response, NextFunction } from 'express'
import type { AuthRequest } from '../middleware/auth.js'
import { videoService } from '../services/videoService.js'

export class VideoController {
  list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { status, search } = req.query
      const videos = videoService.list(req.userId!, {
        status: status as string | undefined,
        search: search as string | undefined,
      })
      res.json({ data: videos })
    } catch (err) { next(err) }
  }

  getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const video = videoService.getById(req.params.id, req.userId!)
      res.json({ data: video })
    } catch (err) { next(err) }
  }

  create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const video = videoService.create(req.userId!, req.body)
      res.status(201).json({ data: video })
    } catch (err) { next(err) }
  }

  update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const video = videoService.update(req.params.id, req.userId!, req.body)
      res.json({ data: video })
    } catch (err) { next(err) }
  }

  delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      videoService.delete(req.params.id, req.userId!)
      res.json({ message: '删除成功' })
    } catch (err) { next(err) }
  }
}

export const videoController = new VideoController()
