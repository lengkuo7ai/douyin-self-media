import apiClient from './client'

export interface Video {
  id: string
  user_id: string
  account_id: string | null
  title: string
  description: string | null
  status: string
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

export async function fetchVideos(params?: { status?: string; search?: string }): Promise<Video[]> {
  const { data } = await apiClient.get('/videos', { params })
  return data.data
}

export async function getVideo(id: string): Promise<Video> {
  const { data } = await apiClient.get(`/videos/${id}`)
  return data.data
}

export async function createVideo(input: Partial<Video>): Promise<Video> {
  const { data } = await apiClient.post('/videos', input)
  return data.data
}

export async function updateVideo(id: string, input: Partial<Video>): Promise<Video> {
  const { data } = await apiClient.put(`/videos/${id}`, input)
  return data.data
}

export async function deleteVideo(id: string): Promise<void> {
  await apiClient.delete(`/videos/${id}`)
}
