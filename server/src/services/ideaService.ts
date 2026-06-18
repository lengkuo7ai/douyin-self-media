import { getDb, saveDb } from '../config/database.js'
import { v4 as uuid } from 'uuid'
import type { ContentIdea, IdeaStatus } from '../types/index.js'

export class IdeaService {
  list(userId: string, filters?: { category?: string; status?: string; search?: string }) {
    const db = getDb()
    let sql = 'SELECT * FROM content_ideas WHERE user_id = ?'
    const params: unknown[] = [userId]

    if (filters?.category) {
      sql += ' AND category = ?'
      params.push(filters.category)
    }
    if (filters?.status) {
      sql += ' AND status = ?'
      params.push(filters.status)
    }
    if (filters?.search) {
      sql += ' AND (title LIKE ? OR description LIKE ?)'
      params.push(`%${filters.search}%`, `%${filters.search}%`)
    }

    sql += ' ORDER BY priority DESC, created_at DESC'

    const result = db.exec(sql, params)
    if (result.length === 0) return []

    const columns = result[0].columns
    return result[0].values.map((row) => this.rowToIdea(columns, row))
  }

  getById(id: string, userId: string): ContentIdea {
    const db = getDb()
    const result = db.exec('SELECT * FROM content_ideas WHERE id = ? AND user_id = ?', [id, userId])
    if (result.length === 0 || result[0].values.length === 0) {
      throw new AppError(404, '选题不存在')
    }
    return this.rowToIdea(result[0].columns, result[0].values[0])
  }

  create(userId: string, data: {
    title: string
    description?: string
    category?: string
    tags?: string
    source_url?: string
    priority?: number
  }): ContentIdea {
    const db = getDb()
    const id = uuid()
    const now = new Date().toISOString()

    db.run(
      `INSERT INTO content_ideas (id, user_id, title, description, category, tags, source_url, priority, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, userId, data.title,
        data.description || null,
        data.category || 'general',
        data.tags || null,
        data.source_url || null,
        data.priority || 0,
        now, now,
      ],
    )

    saveDb()
    return this.getById(id, userId)
  }

  update(id: string, userId: string, data: {
    title?: string
    description?: string
    category?: string
    tags?: string
    status?: IdeaStatus
    priority?: number
    score?: number
  }): ContentIdea {
    const db = getDb()
    const existing = this.getById(id, userId)

    const now = new Date().toISOString()
    db.run(
      `UPDATE content_ideas SET
        title = ?, description = ?, category = ?, tags = ?, status = ?,
        priority = ?, score = ?, updated_at = ?
       WHERE id = ? AND user_id = ?`,
      [
        data.title ?? existing.title,
        data.description ?? existing.description,
        data.category ?? existing.category,
        data.tags ?? existing.tags,
        data.status ?? existing.status,
        data.priority ?? existing.priority,
        data.score ?? existing.score,
        now, id, userId,
      ],
    )

    saveDb()
    return this.getById(id, userId)
  }

  delete(id: string, userId: string): void {
    const db = getDb()
    this.getById(id, userId) // Verify exists
    db.run('DELETE FROM content_ideas WHERE id = ? AND user_id = ?', [id, userId])
    saveDb()
  }

  private rowToIdea(columns: string[], row: unknown[]): ContentIdea {
    const obj: Record<string, unknown> = {}
    columns.forEach((col, i) => { obj[col] = row[i] })
    return obj as unknown as ContentIdea
  }
}

import { AppError } from '../middleware/errorHandler.js'
export const ideaService = new IdeaService()
