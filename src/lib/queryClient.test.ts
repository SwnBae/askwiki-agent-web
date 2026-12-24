import { ApiError } from './apiClient'
import { shouldRetry } from './queryClient'

describe('shouldRetry', () => {
  it('4xx 는 재시도하지 않고, 그 외는 1회만', () => {
    expect(shouldRetry(0, new ApiError(404, 'X', 'm'))).toBe(false)
    expect(shouldRetry(0, new ApiError(499, 'X', 'm'))).toBe(false)
    expect(shouldRetry(0, new ApiError(500, 'X', 'm'))).toBe(true)
    expect(shouldRetry(1, new ApiError(500, 'X', 'm'))).toBe(false)
    expect(shouldRetry(0, new ApiError(0, 'NETWORK', 'm'))).toBe(true)
    expect(shouldRetry(0, new Error('x'))).toBe(true)
  })
})
