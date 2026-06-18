import { useMutation } from '@tanstack/react-query'
import * as aiApi from '../api/ai'
import { message } from 'antd'

export function useGenerateIdeas() {
  return useMutation({
    mutationFn: aiApi.generateIdeas,
    onError: (err: any) => {
      message.error(err.response?.data?.error || 'AI 生成失败')
    },
  })
}

export function useGenerateScript() {
  return useMutation({
    mutationFn: aiApi.generateScript,
    onError: (err: any) => {
      message.error(err.response?.data?.error || 'AI 生成失败')
    },
  })
}

export function useOptimizeTitle() {
  return useMutation({
    mutationFn: aiApi.optimizeTitle,
    onError: (err: any) => {
      message.error(err.response?.data?.error || 'AI 优化失败')
    },
  })
}
