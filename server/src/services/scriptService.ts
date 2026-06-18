import { getDb, saveDb } from '../config/database.js'
import { v4 as uuid } from 'uuid'
import type { Script, ScriptStatus } from '../types/index.js'

export class ScriptService {
  list(userId: string, filters?: { status?: string; video_id?: string }) {
    const db = getDb()
    let sql = 'SELECT * FROM scripts WHERE user_id = ?'
    const params: unknown[] = [userId]

    if (filters?.status) {
      sql += ' AND status = ?'
      params.push(filters.status)
    }
    if (filters?.video_id) {
      sql += ' AND video_id = ?'
      params.push(filters.video_id)
    }

    sql += ' ORDER BY updated_at DESC'

    const result = db.exec(sql, params)
    if (result.length === 0) return []

    return result[0].values.map((row) => this.rowToObj(result[0].columns, row)) as Script[]
  }

  getById(id: string, userId: string): Script {
    const db = getDb()
    const result = db.exec('SELECT * FROM scripts WHERE id = ? AND user_id = ?', [id, userId])
    if (result.length === 0 || result[0].values.length === 0) {
      throw new AppError(404, '脚本不存在')
    }
    return this.rowToObj(result[0].columns, result[0].values[0]) as Script
  }

  create(userId: string, data: {
    title: string
    content?: string
    video_id?: string
    idea_id?: string
  }): Script {
    const db = getDb()
    const id = uuid()
    const now = new Date().toISOString()

    db.run(
      `INSERT INTO scripts (id, user_id, title, content, video_id, idea_id, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, userId, data.title,
        data.content || '',
        data.video_id || null,
        data.idea_id || null,
        now, now,
      ],
    )

    saveDb()
    return this.getById(id, userId)
  }

  update(id: string, userId: string, data: {
    title?: string
    content?: string
    status?: ScriptStatus
    video_id?: string
    idea_id?: string
  }): Script {
    const db = getDb()
    const existing = this.getById(id, userId)
    const now = new Date().toISOString()

    db.run(
      `UPDATE scripts SET
        title = ?, content = ?, status = ?, video_id = ?, idea_id = ?,
        version = version + 1, updated_at = ?
       WHERE id = ? AND user_id = ?`,
      [
        data.title ?? existing.title,
        data.content ?? existing.content,
        data.status ?? existing.status,
        data.video_id ?? existing.video_id,
        data.idea_id ?? existing.idea_id,
        now, id, userId,
      ],
    )

    saveDb()
    return this.getById(id, userId)
  }

  delete(id: string, userId: string): void {
    const db = getDb()
    this.getById(id, userId)
    db.run('DELETE FROM scripts WHERE id = ? AND user_id = ?', [id, userId])
    saveDb()
  }

  private rowToObj(columns: string[], row: unknown[]): Record<string, unknown> {
    const obj: Record<string, unknown> = {}
    columns.forEach((col, i) => { obj[col] = row[i] })
    return obj
  }
}

import { AppError } from '../middleware/errorHandler.js'
export const scriptService = new ScriptService()
