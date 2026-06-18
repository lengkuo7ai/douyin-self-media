import { getDb, saveDb } from '../config/database.js'
import { v4 as uuid } from 'uuid'
import type { ScheduleItem, ScheduleStatus } from '../types/index.js'

export class ScheduleService {
  list(userId: string, yearMonth?: string) {
    const db = getDb()
    let sql = 'SELECT * FROM schedule_items WHERE user_id = ?'
    const params: unknown[] = [userId]

    if (yearMonth) {
      sql += " AND scheduled_date LIKE ?"
      params.push(`${yearMonth}%`)
    }

    sql += ' ORDER BY scheduled_date ASC, scheduled_time ASC'

    const result = db.exec(sql, params)
    if (result.length === 0) return []

    return result[0].values.map((row) => this.rowToObj(result[0].columns, row)) as ScheduleItem[]
  }

  getById(id: string, userId: string): ScheduleItem {
    const db = getDb()
    const result = db.exec('SELECT * FROM schedule_items WHERE id = ? AND user_id = ?', [id, userId])
    if (result.length === 0 || result[0].values.length === 0) {
      throw new AppError(404, '排期不存在')
    }
    return this.rowToObj(result[0].columns, result[0].values[0]) as ScheduleItem
  }

  create(userId: string, data: {
    title: string
    scheduled_date: string
    scheduled_time?: string
    video_id?: string
    script_id?: string
    notes?: string
  }): ScheduleItem {
    const db = getDb()
    const id = uuid()
    const now = new Date().toISOString()

    db.run(
      `INSERT INTO schedule_items (id, user_id, title, scheduled_date, scheduled_time, video_id, script_id, notes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, userId, data.title,
        data.scheduled_date,
        data.scheduled_time || null,
        data.video_id || null,
        data.script_id || null,
        data.notes || null,
        now, now,
      ],
    )

    saveDb()
    return this.getById(id, userId)
  }

  update(id: string, userId: string, data: {
    title?: string
    scheduled_date?: string
    scheduled_time?: string
    status?: ScheduleStatus
    notes?: string
  }): ScheduleItem {
    const db = getDb()
    const existing = this.getById(id, userId)
    const now = new Date().toISOString()

    db.run(
      `UPDATE schedule_items SET
        title = ?, scheduled_date = ?, scheduled_time = ?, status = ?, notes = ?, updated_at = ?
       WHERE id = ? AND user_id = ?`,
      [
        data.title ?? existing.title,
        data.scheduled_date ?? existing.scheduled_date,
        data.scheduled_time ?? existing.scheduled_time,
        data.status ?? existing.status,
        data.notes ?? existing.notes,
        now, id, userId,
      ],
    )

    saveDb()
    return this.getById(id, userId)
  }

  delete(id: string, userId: string): void {
    const db = getDb()
    this.getById(id, userId)
    db.run('DELETE FROM schedule_items WHERE id = ? AND user_id = ?', [id, userId])
    saveDb()
  }

  private rowToObj(columns: string[], row: unknown[]): Record<string, unknown> {
    const obj: Record<string, unknown> = {}
    columns.forEach((col, i) => { obj[col] = row[i] })
    return obj
  }
}

import { AppError } from '../middleware/errorHandler.js'
export const scheduleService = new ScheduleService()
