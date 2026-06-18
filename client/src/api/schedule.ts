import apiClient from './client'

export interface ScheduleItem {
  id: string
  user_id: string
  video_id: string | null
  script_id: string | null
  title: string
  scheduled_date: string
  scheduled_time: string | null
  platform: string
  status: string
  notes: string | null
  created_at: string
  updated_at: string
}

export async function fetchSchedule(month?: string): Promise<ScheduleItem[]> {
  const { data } = await apiClient.get('/schedule', { params: { month } })
  return data.data
}

export async function createScheduleItem(input: Partial<ScheduleItem>): Promise<ScheduleItem> {
  const { data } = await apiClient.post('/schedule', input)
  return data.data
}

export async function updateScheduleItem(id: string, input: Partial<ScheduleItem>): Promise<ScheduleItem> {
  const { data } = await apiClient.put(`/schedule/${id}`, input)
  return data.data
}

export async function deleteScheduleItem(id: string): Promise<void> {
  await apiClient.delete(`/schedule/${id}`)
}
