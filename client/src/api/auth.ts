import apiClient from './client'

export interface LoginParams {
  email: string
  password: string
}

export interface RegisterParams {
  email: string
  password: string
  name: string
}

export interface User {
  id: string
  email: string
  name: string
  avatar: string | null
  created_at: string
  updated_at: string
}

export interface AuthResponse {
  user: User
  token: string
}

export async function login(params: LoginParams): Promise<AuthResponse> {
  const { data } = await apiClient.post('/auth/login', params)
  return data
}

export async function register(params: RegisterParams): Promise<AuthResponse> {
  const { data } = await apiClient.post('/auth/register', params)
  return data
}

export async function getMe(): Promise<{ user: User }> {
  const { data } = await apiClient.get('/auth/me')
  return data
}
