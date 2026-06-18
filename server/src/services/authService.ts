import { getDb } from '../config/database.js'
import { v4 as uuid } from 'uuid'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { config } from '../config/env.js'
import type { User, UserWithPassword } from '../types/index.js'

export class AuthService {
  register(email: string, password: string, name: string): { user: User; token: string } {
    const db = getDb()

    // Check if email already exists
    const existing = db.exec('SELECT id FROM users WHERE email = ?', [email])
    if (existing.length > 0 && existing[0].values.length > 0) {
      throw new AppError(409, '该邮箱已被注册')
    }

    const id = uuid()
    const passwordHash = bcrypt.hashSync(password, 10)

    db.run(
      'INSERT INTO users (id, email, password_hash, name) VALUES (?, ?, ?, ?)',
      [id, email, passwordHash, name],
    )

    // Also create a default douyin account for the user
    const accountId = uuid()
    db.run(
      'INSERT INTO douyin_accounts (id, user_id, account_name) VALUES (?, ?, ?)',
      [accountId, id, name + '的抖音账号'],
    )

    const user: User = {
      id,
      email,
      name,
      avatar: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    const token = this.generateToken(id)

    return { user, token }
  }

  login(email: string, password: string): { user: User; token: string } {
    const db = getDb()

    const result = db.exec(
      'SELECT id, email, password_hash, name, avatar, created_at, updated_at FROM users WHERE email = ?',
      [email],
    )

    if (result.length === 0 || result[0].values.length === 0) {
      throw new AppError(401, '邮箱或密码错误')
    }

    const row = result[0].values[0]
    const userWithPassword: UserWithPassword = {
      id: row[0] as string,
      email: row[1] as string,
      password_hash: row[2] as string,
      name: row[3] as string,
      avatar: row[4] as string | null,
      created_at: row[5] as string,
      updated_at: row[6] as string,
    }

    const isValid = bcrypt.compareSync(password, userWithPassword.password_hash)
    if (!isValid) {
      throw new AppError(401, '邮箱或密码错误')
    }

    const { password_hash, ...user } = userWithPassword
    const token = this.generateToken(user.id)

    return { user, token }
  }

  getMe(userId: string): User {
    const db = getDb()

    const result = db.exec(
      'SELECT id, email, name, avatar, created_at, updated_at FROM users WHERE id = ?',
      [userId],
    )

    if (result.length === 0 || result[0].values.length === 0) {
      throw new AppError(404, '用户不存在')
    }

    const row = result[0].values[0]
    return {
      id: row[0] as string,
      email: row[1] as string,
      name: row[2] as string,
      avatar: row[3] as string | null,
      created_at: row[4] as string,
      updated_at: row[5] as string,
    }
  }

  private generateToken(userId: string): string {
    return jwt.sign({ userId }, config.jwtSecret, { expiresIn: '7d' })
  }
}

// We need AppError here, import from middleware
import { AppError } from '../middleware/errorHandler.js'

export const authService = new AuthService()
