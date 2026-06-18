import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as videosApi from '../api/videos'
import { message } from 'antd'

export function useVideos(params?: { status?: string; search?: string }) {
  return useQuery({
    queryKey: ['videos', params],
    queryFn: () => videosApi.fetchVideos(params),
  })
}

export function useVideo(id: string) {
  return useQuery({
    queryKey: ['videos', id],
    queryFn: () => videosApi.getVideo(id),
    enabled: !!id,
  })
}

export function useCreateVideo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: videosApi.createVideo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['videos'] })
      message.success('视频创建成功')
    },
    onError: (err: any) => message.error(err.response?.data?.error || '创建失败'),
  })
}

export function useUpdateVideo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string } & Record<string, unknown>) =>
      videosApi.updateVideo(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['videos'] })
      message.success('视频更新成功')
    },
    onError: (err: any) => message.error(err.response?.data?.error || '更新失败'),
  })
}

export function useDeleteVideo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: videosApi.deleteVideo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['videos'] })
      message.success('视频已归档')
    },
    onError: (err: any) => message.error(err.response?.data?.error || '操作失败'),
  })
}
