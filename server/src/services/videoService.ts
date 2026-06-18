import { getDb, saveDb } from '../config/database.js'
import { v4 as uuid } from 'uuid'
import type { Video, VideoStatus } from '../types/index.js'

export class VideoService {
  list(userId: string, filters?: { status?: string; search?: string }) {
    const db = getDb()
    let sql = 'SELECT * FROM videos WHERE user_id = ?'
    const params: unknown[] = [userId]

    if (filters?.status) {
      sql += ' AND status = ?'
      params.push(filters.status)
    }
    if (filters?.search) {
      sql += ' AND title LIKE ?'
      params.push(`%${filters.search}%`)
    }

    sql += ' ORDER BY created_at DESC'

    const result = db.exec(sql, params)
    if (result.length === 0) return []

    return result[0].values.map((row) => this.rowToObj(result[0].columns, row)) as Video[]
  }

  getById(id: string, userId: string): Video {
    const db = getDb()
    const result = db.exec('SELECT * FROM videos WHERE id = ? AND user_id = ?', [id, userId])
    if (result.length === 0 || result[0].values.length === 0) {
      throw new AppError(404, '视频不存在')
    }
    return this.rowToObj(result[0].columns, result[0].values[0]) as Video
  }

  create(userId: string, data: { title: string; description?: string; account_id?: string }): Video {
    const db = getDb()
    const id = uuid()
    const now = new Date().toISOString()

    db.run(
      `INSERT INTO videos (id, user_id, title, description, account_id, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, userId, data.title, data.description || null, data.account_id || null, now, now],
    )

    saveDb()
    return this.getById(id, userId)
  }

  update(id: string, userId: string, data: {
    title?: string
    description?: string
    status?: VideoStatus
    url?: string
    thumbnail?: string
    duration?: number
    views?: number
    likes?: number
    comments?: number
    shares?: number
  }): Video {
    const db = getDb()
    const existing = this.getById(id, userId)
    const now = new Date().toISOString()

    db.run(
      `UPDATE videos SET
        title = ?, description = ?, status = ?, url = ?, thumbnail = ?,
        duration = ?, views = ?, likes = ?, comments = ?, shares = ?,
        updated_at = ?
       WHERE id = ? AND user_id = ?`,
      [
        data.title ?? existing.title,
        data.description ?? existing.description,
        data.status ?? existing.status,
        data.url ?? existing.url,
        data.thumbnail ?? existing.thumbnail,
        data.duration ?? existing.duration,
        data.views ?? existing.views,
        data.likes ?? existing.likes,
        data.comments ?? existing.comments,
        data.shares ?? existing.shares,
        now, id, userId,
      ],
    )

    saveDb()
    return this.getById(id, userId)
  }

  delete(id: string, userId: string): void {
    const db = getDb()
    this.getById(id, userId)
    db.run('DELETE FROM videos WHERE id = ? AND user_id = ?', [id, userId])
    saveDb()
  }

  private rowToObj(columns: string[], row: unknown[]): Record<string, unknown> {
    const obj: Record<string, unknown> = {}
    columns.forEach((col, i) => { obj[col] = row[i] })
    return obj
  }
}

import { AppError } from '../middleware/errorHandler.js'
export const videoService = new VideoService()
