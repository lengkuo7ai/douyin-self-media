import { initDatabase, saveDb, getDb } from '../config/database.js'
import { runMigrations } from './migrate.js'
import { v4 as uuid } from 'uuid'
import bcrypt from 'bcryptjs'

async function seed() {
  await initDatabase()
  runMigrations()

  const db = getDb()

  console.log('🌱 Seeding database...')

  // Create demo user
  const userId = uuid()
  const passwordHash = bcrypt.hashSync('demo123', 10)
  db.run(
    'INSERT OR IGNORE INTO users (id, email, password_hash, name) VALUES (?, ?, ?, ?)',
    [userId, 'demo@douyin.com', passwordHash, '自媒体创作者'],
  )

  // Create douyin account
  const accountId = uuid()
  db.run(
    'INSERT OR IGNORE INTO douyin_accounts (id, user_id, account_name, followers) VALUES (?, ?, ?, ?)',
    [accountId, userId, '创作者官方账号', 52800],
  )

  // Create sample videos
  const sampleVideos = [
    { title: '3个AI工具让你效率翻倍', status: 'published', views: 125000, likes: 8900, comments: 456, shares: 2300, duration: 58 },
    { title: '职场新人必知的5个潜规则', status: 'published', views: 89000, likes: 6200, comments: 780, shares: 1500, duration: 45 },
    { title: '我花100小时整理的笔记方法', status: 'published', views: 230000, likes: 15600, comments: 1200, shares: 4500, duration: 72 },
    { title: '这样拍视频，播放量翻10倍', status: 'published', views: 67000, likes: 4300, comments: 320, shares: 890, duration: 35 },
    { title: '30天涨粉5万的秘诀', status: 'editing', views: 0, likes: 0, comments: 0, shares: 0, duration: 60 },
    { title: '短视频运营底层逻辑', status: 'scripting', views: 0, likes: 0, comments: 0, shares: 0, duration: 90 },
    { title: '爆款标题的万能公式', status: 'draft', views: 0, likes: 0, comments: 0, shares: 0, duration: 40 },
  ]

  const videoIds: string[] = []
  const now = new Date().toISOString()

  for (const v of sampleVideos) {
    const vid = uuid()
    videoIds.push(vid)
    const publishedAt = v.status === 'published'
      ? new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
      : null

    db.run(
      `INSERT INTO videos (id, user_id, account_id, title, status, views, likes, comments, shares, duration, published_at, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [vid, userId, accountId, v.title, v.status, v.views, v.likes, v.comments, v.shares, v.duration, publishedAt, now, now],
    )
  }

  // Create sample ideas
  const sampleIdeas = [
    { title: 'AI时代普通人如何抓住机会', category: 'knowledge', priority: 5, status: 'approved' },
    { title: '打工人的100种副业选择', category: 'tutorial', priority: 4, status: 'new' },
    { title: '我的电子设备全家福', category: 'review', priority: 3, status: 'in_progress' },
    { title: '居家办公桌面改造', category: 'vlog', priority: 3, status: 'new' },
    { title: '2026年最值得学的技能', category: 'knowledge', priority: 4, status: 'new' },
    { title: '如何用手机拍出电影感', category: 'tutorial', priority: 5, status: 'approved' },
  ]

  for (const idea of sampleIdeas) {
    db.run(
      `INSERT INTO content_ideas (id, user_id, title, category, priority, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [uuid(), userId, idea.title, idea.category, idea.priority, idea.status, now, now],
    )
  }

  // Create sample scripts
  if (videoIds.length > 0) {
    db.run(
      `INSERT INTO scripts (id, user_id, video_id, title, content, status, version, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        uuid(), userId, videoIds[0],
        '3个AI工具让你效率翻倍 - 脚本',
        `# 3个AI工具让你效率翻倍\n\n## 开头（0-5秒）\n哇！这三个AI工具简直是打工人的福音！\n\n## 正文（5-50秒）\n### 第一个工具：AI写作助手\n每天帮你写报告、邮件、方案...\n\n### 第二个工具：AI视频剪辑\n一键生成字幕，自动配音...\n\n### 第三个工具：AI数据分析\n上传表格，秒出图表和洞察...\n\n## 结尾（50-58秒）\n关注我，每天分享一个效率工具！评论区说说你最想用哪个？`,
        'approved', 3, now, now,
      ],
    )
  }

  // Create sample schedule items
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  const dayAfter = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  const sampleSchedules = [
    { title: '发布效率工具视频', date: tomorrow, time: '18:00' },
    { title: '拍摄桌面改造素材', date: dayAfter, time: '14:00' },
    { title: '发布涨粉秘诀视频', date: nextWeek, time: '18:00' },
  ]

  for (const s of sampleSchedules) {
    db.run(
      `INSERT INTO schedule_items (id, user_id, title, scheduled_date, scheduled_time, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [uuid(), userId, s.title, s.date, s.time, now, now],
    )
  }

  // Create analytics snapshots (30 days of fake data)
  for (let i = 30; i >= 0; i--) {
    const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    const dayViews = Math.floor(3000 + Math.random() * 8000)
    const dayLikes = Math.floor(dayViews * (0.05 + Math.random() * 0.08))
    const dayComments = Math.floor(dayViews * (0.005 + Math.random() * 0.01))
    const dayShares = Math.floor(dayViews * (0.01 + Math.random() * 0.03))
    const dayFollowers = Math.floor(100 + Math.random() * 300)

    for (const vid of videoIds.slice(0, 4)) { // Only published videos get analytics
      db.run(
        `INSERT INTO analytics_snapshots (id, video_id, account_id, views, likes, comments, shares, followers, recorded_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [uuid(), vid, accountId, Math.floor(dayViews / 4), Math.floor(dayLikes / 4), Math.floor(dayComments / 4), Math.floor(dayShares / 4), dayFollowers, date],
      )
    }
  }

  saveDb()
  console.log('✅ Seed data created successfully!')
  console.log('📧 Demo login: demo@douyin.com / demo123')
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})
