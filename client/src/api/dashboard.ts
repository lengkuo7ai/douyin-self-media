import apiClient from './client'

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

export async function fetchDashboardOverview(): Promise<DashboardOverview> {
  const { data } = await apiClient.get('/dashboard/overview')
  return data.data
}

export async function fetchDashboardTrends(days = 30): Promise<TrendDataPoint[]> {
  const { data } = await apiClient.get('/dashboard/trends', { params: { days } })
  return data.data
}
