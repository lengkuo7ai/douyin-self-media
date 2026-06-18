import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as scheduleApi from '../api/schedule'
import { message } from 'antd'

export function useSchedule(month?: string) {
  return useQuery({
    queryKey: ['schedule', month],
    queryFn: () => scheduleApi.fetchSchedule(month),
  })
}

export function useCreateScheduleItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: scheduleApi.createScheduleItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schedule'] })
      message.success('排期创建成功')
    },
    onError: (err: any) => message.error(err.response?.data?.error || '创建失败'),
  })
}

export function useUpdateScheduleItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string } & Record<string, unknown>) =>
      scheduleApi.updateScheduleItem(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schedule'] })
      message.success('排期已更新')
    },
    onError: (err: any) => message.error(err.response?.data?.error || '更新失败'),
  })
}

export function useDeleteScheduleItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: scheduleApi.deleteScheduleItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schedule'] })
      message.success('已删除')
    },
    onError: (err: any) => message.error(err.response?.data?.error || '删除失败'),
  })
}
