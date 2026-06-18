import apiClient from './client'

export interface ContentIdea {
  id: string
  user_id: string
  title: string
  description: string | null
  category: string
  tags: string | null
  source_url: string | null
  status: string
  priority: number
  score: number
  ai_generated: number
  created_at: string
  updated_at: string
}

export interface IdeaFilters {
  category?: string
  status?: string
  search?: string
}

export async function fetchIdeas(filters?: IdeaFilters): Promise<ContentIdea[]> {
  const { data } = await apiClient.get('/ideas', { params: filters })
  return data.data
}

export async function getIdea(id: string): Promise<ContentIdea> {
  const { data } = await apiClient.get(`/ideas/${id}`)
  return data.data
}

export async function createIdea(input: Partial<ContentIdea>): Promise<ContentIdea> {
  const { data } = await apiClient.post('/ideas', input)
  return data.data
}

export async function updateIdea(id: string, input: Partial<ContentIdea>): Promise<ContentIdea> {
  const { data } = await apiClient.put(`/ideas/${id}`, input)
  return data.data
}

export async function deleteIdea(id: string): Promise<void> {
  await apiClient.delete(`/ideas/${id}`)
}
