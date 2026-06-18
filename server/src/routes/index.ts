import { Router } from 'express'
import { authRoutes } from './auth.js'
import { ideaRoutes } from './ideas.js'
import { scriptRoutes } from './scripts.js'
import { videoRoutes } from './videos.js'
import { dashboardRoutes } from './dashboard.js'
import { scheduleRoutes } from './schedule.js'
import { aiRoutes } from './ai.js'

export const routes = Router()

routes.use('/auth', authRoutes)
routes.use('/ideas', ideaRoutes)
routes.use('/scripts', scriptRoutes)
routes.use('/videos', videoRoutes)
routes.use('/dashboard', dashboardRoutes)
routes.use('/schedule', scheduleRoutes)
routes.use('/ai', aiRoutes)
