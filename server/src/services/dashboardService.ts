import { getDb } from '../config/database.js'
import type { DashboardOverview, TrendDataPoint } from '../types/index.js'

// Get a scalar value from DB, handling empty results
function getScalar(result: any[], defaultValue = 0): number {
  if (result.length === 0 || result[0].values.length === 0) return defaultValue
  return Number(result[0].values[0][0]) || defaultValue
}

export class DashboardService {
  getOverview(userId: string): DashboardOverview {
    const db = getDb()

    const totalVideos = getScalar(
      db.exec('SELECT COUNT(*) FROM videos WHERE user_id = ?', [userId]),
    )

    const totalViews = getScalar(
      db.exec('SELECT COALESCE(SUM(views), 0) FROM videos WHERE user_id = ?', [userId]),
    )

    const totalFollowers = getScalar(
      db.exec('SELECT COALESCE(SUM(followers), 0) FROM douyin_accounts WHERE user_id = ?', [userId]),
    )

    // Engagement rate = (likes + comments + shares) / views
    const totalLikes = getScalar(
      db.exec('SELECT COALESCE(SUM(likes), 0) FROM videos WHERE user_id = ?', [userId]),
    )
    const totalComments = getScalar(
      db.exec('SELECT COALESCE(SUM(comments), 0) FROM videos WHERE user_id = ?', [userId]),
    )
    const totalShares = getScalar(
      db.exec('SELECT COALESCE(SUM(shares), 0) FROM videos WHERE user_id = ?', [userId]),
    )

    const engagementRate = totalViews > 0
      ? Number((((totalLikes + totalComments + totalShares) / totalViews) * 100).toFixed(1))
      : 0

    // For deltas we compare with snapshots from 7 days ago (or use 0 if no data)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    const recentViews = getScalar(
      db.exec(
        'SELECT COALESCE(SUM(views), 0) FROM analytics_snapshots WHERE recorded_at >= ?',
        [sevenDaysAgo],
      ),
    )

    return {
      totalVideos,
      totalViews,
      totalFollowers,
      engagementRate,
      viewsDelta: recentViews > 0 ? Math.round((recentViews / (totalViews || 1)) * 100) : 0,
      followersDelta: 0,
      engagementDelta: 0,
    }
  }

  getTrends(userId: string, days = 30): TrendDataPoint[] {
    const db = getDb()
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

    const result = db.exec(
      `SELECT recorded_at AS date,
              COALESCE(SUM(views), 0) AS views,
              COALESCE(SUM(likes), 0) AS likes,
              COALESCE(SUM(followers), 0) AS followers
       FROM analytics_snapshots
       WHERE recorded_at >= ?
       GROUP BY recorded_at
       ORDER BY recorded_at ASC`,
      [startDate],
    )

    if (result.length === 0) return []

    return result[0].values.map((row) => ({
      date: row[0] as string,
      views: Number(row[1]) || 0,
      likes: Number(row[2]) || 0,
      followers: Number(row[3]) || 0,
    }))
  }
}

export const dashboardService = new DashboardService()
