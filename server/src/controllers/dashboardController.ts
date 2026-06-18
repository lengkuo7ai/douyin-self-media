import type { Response, NextFunction } from 'express'
import type { AuthRequest } from '../middleware/auth.js'
import { dashboardService } from '../services/dashboardService.js'

export class DashboardController {
  overview(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const data = dashboardService.getOverview(req.userId!)
      res.json({ data })
    } catch (err) { next(err) }
  }

  trends(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const days = parseInt(req.query.days as string) || 30
      const data = dashboardService.getTrends(req.userId!, days)
      res.json({ data })
    } catch (err) { next(err) }
  }
}

export const dashboardController = new DashboardController()
