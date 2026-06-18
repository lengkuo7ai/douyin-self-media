// ============ User ============
export interface User {
  id: string
  email: string
  name: string
  avatar: string | null
  created_at: string
  updated_at: string
}

export interface UserWithPassword extends User {
  password_hash: string
}

// ============ Douyin Account ============
export interface DouyinAccount {
  id: string
  user_id: string
  account_name: string
  account_id: string | null
  followers: number
  avatar: string | null
  created_at: string
}

// ============ Video ============
export type VideoStatus = 'draft' | 'scripting' | 'filming' | 'editing' | 'ready' | 'published' | 'archived'

export interface Video {
  id: string
  user_id: string
  account_id: string | null
  title: string
  description: string | null
  status: VideoStatus
  url: string | null
  thumbnail: string | null
  duration: number | null
  views: number
  likes: number
  comments: number
  shares: number
  published_at: string | null
  created_at: string
  updated_at: string
}

// ============ Content Idea ============
export type IdeaStatus = 'new' | 'approved' | 'in_progress' | 'used' | 'archived'

export interface ContentIdea {
  id: string
  user_id: string
  title: string
  description: string | null
  category: string
  tags: string | null
  source_url: string | null
  status: IdeaStatus
  priority: number
  score: number
  ai_generated: number
  ai_prompt: string | null
  created_at: string
  updated_at: string
}

// ============ Script ============
export type ScriptStatus = 'draft' | 'review' | 'approved' | 'final'

export interface Script {
  id: string
  user_id: string
  video_id: string | null
  idea_id: string | null
  title: string
  content: string
  version: number
  status: ScriptStatus
  ai_generated: number
  ai_prompt: string | null
  ai_model: string | null
  created_at: string
  updated_at: string
}

// ============ Schedule ============
export type ScheduleStatus = 'scheduled' | 'published' | 'cancelled' | 'rescheduled'

export interface ScheduleItem {
  id: string
  user_id: string
  video_id: string | null
  script_id: string | null
  title: string
  scheduled_date: string
  scheduled_time: string | null
  platform: string
  status: ScheduleStatus
  notes: string | null
  created_at: string
  updated_at: string
}

// ============ Analytics ============
export interface AnalyticsSnapshot {
  id: string
  video_id: string
  account_id: string
  views: number
  likes: number
  comments: number
  shares: number
  followers: number
  recorded_at: string
}

// ============ Dashboard ============
export interface DashboardOverview {
  totalVideos: number
  totalViews: number
  totalFollowers: number
  engagementRate: number
  viewsDelta: number
  followersDelta: number
  engagementDelta: number
}

export interface TrendDataPoint {
  date: string
  views: number
  likes: number
  followers: number
}

// ============ API Response ============
export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}
