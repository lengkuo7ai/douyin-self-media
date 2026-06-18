import apiClient from './client'

export interface AIGeneratedIdea {
  title: string
  description: string
  category: string
  tags: string[]
  score: number
}

export interface AIGeneratedScript {
  title: string
  content: string
  hashtags: string[]
}

export interface AITitleResult {
  titles: string[]
  analysis: string
}

export async function generateIdeas(params: {
  topic: string
  niche: string
  count: number
}): Promise<AIGeneratedIdea[]> {
  const { data } = await apiClient.post('/ai/generate-ideas', params)
  return data.data
}

export async function generateScript(params: {
  topic: string
  style: string
  duration: number
  keywords?: string[]
}): Promise<AIGeneratedScript> {
  const { data } = await apiClient.post('/ai/generate-script', params)
  return data.data
}

export async function optimizeTitle(params: {
  title: string
  niche: string
}): Promise<AITitleResult> {
  const { data } = await apiClient.post('/ai/optimize-title', params)
  return data.data
}
