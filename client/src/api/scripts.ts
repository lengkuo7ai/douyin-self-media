import apiClient from './client'

export interface Script {
  id: string
  user_id: string
  video_id: string | null
  idea_id: string | null
  title: string
  content: string
  version: number
  status: string
  ai_generated: number
  ai_prompt: string | null
  ai_model: string | null
  created_at: string
  updated_at: string
}

export async function fetchScripts(params?: { status?: string; video_id?: string }): Promise<Script[]> {
  const { data } = await apiClient.get('/scripts', { params })
  return data.data
}

export async function getScript(id: string): Promise<Script> {
  const { data } = await apiClient.get(`/scripts/${id}`)
  return data.data
}

export async function createScript(input: Partial<Script>): Promise<Script> {
  const { data } = await apiClient.post('/scripts', input)
  return data.data
}

export async function updateScript(id: string, input: Partial<Script>): Promise<Script> {
  const { data } = await apiClient.put(`/scripts/${id}`, input)
  return data.data
}

export async function deleteScript(id: string): Promise<void> {
  await apiClient.delete(`/scripts/${id}`)
}
