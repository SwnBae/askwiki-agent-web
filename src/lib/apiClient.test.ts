import { http, HttpResponse } from 'msw'
import { server } from '@/mocks/server'
import { ApiError, apiClient, NETWORK_ERROR, UNKNOWN_ERROR } from './apiClient'

const failure = (status: number, code: string) =>
  HttpResponse.json({ success: false, error: { code, message: code } }, { status })

describe('apiClient', () => {
  it('성공이면 envelope 의 data 를 돌려준다', async () => {
    server.use(http.get('/api/x', () => HttpResponse.json({ success: true, data: { a: 1 } })))
    expect(await apiClient('/api/x')).toEqual({ a: 1 })
  })

  it('204 는 undefined', async () => {
    server.use(http.delete('/api/x', () => new HttpResponse(null, { status: 204 })))
    expect(await apiClient('/api/x', { method: 'DELETE' })).toBeUndefined()
  })

  it('실패 envelope 는 status·code 를 가진 ApiError', async () => {
    server.use(http.get('/api/x', () => failure(503, 'AGENT-9001')))
    await expect(apiClient('/api/x')).rejects.toMatchObject({ status: 503, code: 'AGENT-9001' })
  })

  it('envelope 가 아닌 오류 응답은 UNKNOWN', async () => {
    server.use(http.get('/api/x', () => new HttpResponse('boom', { status: 500 })))
    const err = await apiClient('/api/x').catch((e) => e)
    expect(err).toBeInstanceOf(ApiError)
    expect(err).toMatchObject({ status: 500, code: UNKNOWN_ERROR })
  })

  it('네트워크 실패는 NETWORK', async () => {
    server.use(http.get('/api/x', () => HttpResponse.error()))
    await expect(apiClient('/api/x')).rejects.toMatchObject({ status: 0, code: NETWORK_ERROR })
  })

  it('Authorization 헤더를 붙이지 않는다', async () => {
    let seen: string | null = 'unset'
    server.use(http.get('/api/x', ({ request }) => {
      seen = request.headers.get('Authorization')
      return HttpResponse.json({ success: true })
    }))
    await apiClient('/api/x')
    expect(seen).toBeNull()
  })

  it('body 가 있으면 JSON 으로 보낸다', async () => {
    let seen: unknown
    server.use(http.post('/api/x', async ({ request }) => {
      seen = await request.json()
      return HttpResponse.json({ success: true })
    }))
    await apiClient('/api/x', { method: 'POST', body: { q: 1 } })
    expect(seen).toEqual({ q: 1 })
  })
})
