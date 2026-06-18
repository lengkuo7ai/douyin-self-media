import { useQuery } from '@tanstack/react-query'
import * as dashboardApi from '../api/dashboard'

export function useDashboardOverview() {
  return useQuery({
    queryKey: ['dashboard', 'overview'],
    queryFn: dashboardApi.fetchDashboardOverview,
    staleTime: 5 * 60 * 1000,
  })
}

export function useDashboardTrends(days = 30) {
  return useQuery({
    queryKey: ['dashboard', 'trends', days],
    queryFn: () => dashboardApi.fetchDashboardTrends(days),
    staleTime: 5 * 60 * 1000,
  })
}
