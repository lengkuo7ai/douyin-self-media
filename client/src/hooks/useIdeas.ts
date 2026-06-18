import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as ideasApi from '../api/ideas'
import type { IdeaFilters } from '../api/ideas'
import { message } from 'antd'

export function useIdeas(filters?: IdeaFilters) {
  return useQuery({
    queryKey: ['ideas', filters],
    queryFn: () => ideasApi.fetchIdeas(filters),
  })
}

export function useIdea(id: string) {
  return useQuery({
    queryKey: ['ideas', id],
    queryFn: () => ideasApi.getIdea(id),
    enabled: !!id,
  })
}

export function useCreateIdea() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ideasApi.createIdea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ideas'] })
      message.success('选题创建成功')
    },
    onError: (err: any) => {
      message.error(err.response?.data?.error || '创建失败')
    },
  })
}

export function useUpdateIdea() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string } & Record<string, unknown>) =>
      ideasApi.updateIdea(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ideas'] })
      message.success('选题更新成功')
    },
    onError: (err: any) => {
      message.error(err.response?.data?.error || '更新失败')
    },
  })
}

export function useDeleteIdea() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ideasApi.deleteIdea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ideas'] })
      message.success('选题已删除')
    },
    onError: (err: any) => {
      message.error(err.response?.data?.error || '删除失败')
    },
  })
}
