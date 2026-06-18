import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as scriptsApi from '../api/scripts'
import { message } from 'antd'

export function useScripts(params?: { status?: string; video_id?: string }) {
  return useQuery({
    queryKey: ['scripts', params],
    queryFn: () => scriptsApi.fetchScripts(params),
  })
}

export function useScript(id: string) {
  return useQuery({
    queryKey: ['scripts', id],
    queryFn: () => scriptsApi.getScript(id),
    enabled: !!id,
  })
}

export function useCreateScript() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: scriptsApi.createScript,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scripts'] })
      message.success('脚本创建成功')
    },
    onError: (err: any) => message.error(err.response?.data?.error || '创建失败'),
  })
}

export function useUpdateScript() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string } & Record<string, unknown>) =>
      scriptsApi.updateScript(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scripts'] })
      message.success('脚本已保存')
    },
    onError: (err: any) => message.error(err.response?.data?.error || '保存失败'),
  })
}

export function useDeleteScript() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: scriptsApi.deleteScript,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scripts'] })
      message.success('脚本已删除')
    },
    onError: (err: any) => message.error(err.response?.data?.error || '删除失败'),
  })
}
