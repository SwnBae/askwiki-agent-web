import { http, HttpResponse } from 'msw'
import { server } from '@/mocks/server'
import { askQuestion } from './chatApi'

describe('askQuestion', () => {
  it('POST /api/chat 에 question 을 보내고 Authorization 헤더는 없다', async () => {
    let auth: string | null = 'unset'
    let body: unknown
    server.use(http.post('/api/chat', async ({ request }) => {
      auth = request.headers.get('Authorization')
      body = await request.json()
      return HttpResponse.json({ success: true, data: { answer: '답 [2]', sources: [{ number: 2, title: 't', link: 'http://x/articles/1' }] } })
    }))
    const res = await askQuestion({ question: '행 잠금은 어떻게 해?' })
    expect(body).toEqual({ question: '행 잠금은 어떻게 해?' })
    expect(auth).toBeNull()
    expect(res.sources[0].number).toBe(2)
  })

  it('오류는 코드를 가진 ApiError 로 던진다', async () => {
    server.use(http.post('/api/chat', () => HttpResponse.json({ success: false, error: { code: 'AGENT-9002', message: 'x' } }, { status: 503 })))
    await expect(askQuestion({ question: 'q' })).rejects.toMatchObject({ status: 503, code: 'AGENT-9002' })
  })
})
