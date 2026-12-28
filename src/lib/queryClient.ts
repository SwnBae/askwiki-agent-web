import { QueryClient } from '@tanstack/react-query'
import { ApiError } from './apiClient'

/** 4xx 는 다시 해도 같으므로 재시도하지 않고, 그 외(네트워크·5xx)는 1회만 */
export function shouldRetry(failureCount: number, error: unknown): boolean {
  if (error instanceof ApiError && error.status >= 400 && error.status <= 499) return false
  return failureCount < 1
}

export const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: shouldRetry } },
})
