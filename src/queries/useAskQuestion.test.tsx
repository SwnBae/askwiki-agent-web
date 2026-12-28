import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import type { ReactNode } from 'react'
import { server } from '@/mocks/server'
import { useAskQuestion } from './useAskQuestion'

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>{children}</QueryClientProvider>
)

describe('useAskQuestion', () => {
  it('성공하면 답변과 출처를 돌려준다(목 응답)', async () => {
    const { result } = renderHook(() => useAskQuestion(), { wrapper })
    act(() => result.current.mutate({ question: '행 잠금은 어떻게 해?' }))
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data?.sources).toEqual([expect.objectContaining({ number: 2 })])
  })

  it('실패해도 자동으로 다시 보내지 않는다', async () => {
    let calls = 0
    server.use(http.post('/api/chat', () => {
      calls += 1
      return HttpResponse.json({ success: false, error: { code: 'AGENT-9001', message: 'x' } }, { status: 503 })
    }))
    const { result } = renderHook(() => useAskQuestion(), { wrapper })
    act(() => result.current.mutate({ question: 'q' }))
    await waitFor(() => expect(result.current.isError).toBe(true))
    await new Promise((r) => setTimeout(r, 50))
    expect(calls).toBe(1)
  })
})
