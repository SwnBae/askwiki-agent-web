import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '@/mocks/server'
import { AskPage } from './AskPage'

function setup() {
  render(
    <QueryClientProvider client={new QueryClient()}>
      <AskPage />
    </QueryClientProvider>,
  )
  return { box: screen.getByLabelText('질문'), send: () => screen.getByRole('button', { name: /질문하기|답변 찾는 중|다시 시도/ }) }
}

const fail = (status: number, code: string) => HttpResponse.json({ success: false, error: { code, message: 'x' } }, { status })

/** 응답을 직접 풀어 줄 때까지 붙잡아 두는 핸들러 */
function hold() {
  let release!: (r: Response) => void
  const gate = new Promise<Response>((r) => (release = r))
  const seen: unknown[] = []
  server.use(http.post('/api/chat', async ({ request }) => {
    seen.push(await request.json())
    return gate
  }))
  return { release, seen }
}

describe('AskPage', () => {
  it('질문을 보내면 질문 말풍선과 답변·출처가 보이고 입력이 비워진다', async () => {
    const { box } = setup()
    await userEvent.type(box, '행 잠금은 어떻게 해?')
    await userEvent.click(screen.getByRole('button', { name: '질문하기' }))
    const mine = await screen.findByRole('region', { name: '내 질문' })
    expect(mine).toHaveTextContent('행 잠금은 어떻게 해?')
    const cite = await screen.findByRole('link', { name: '[2]' })
    expect(cite).toHaveAttribute('href', 'http://localhost:5173/articles/10')
    expect(cite).toHaveAttribute('target', '_blank')
    expect(screen.getByRole('region', { name: '출처' })).toBeInTheDocument()
    await waitFor(() => expect(box).toHaveValue(''))
  })

  it('기다리는 동안 진행 표시가 나오고 중복으로 보낼 수 없으며 질문은 남는다', async () => {
    const { release, seen } = hold()
    const { box, send } = setup()
    await userEvent.type(box, '행 잠금')
    await userEvent.click(send())
    expect(await screen.findByRole('status')).toHaveTextContent('답변을 만드는 중')
    expect(send()).toBeDisabled()
    await userEvent.click(send())
    await userEvent.type(box, '{Control>}{Enter}{/Control}')
    expect(seen).toHaveLength(1)
    expect(box).toHaveValue('행 잠금')
    release(HttpResponse.json({ success: true, data: { answer: '답 [1]', sources: [] } }))
    expect(await screen.findByText(/답 \[1\]/)).toBeInTheDocument()
  })

  it('오류가 나면 문구를 보이고 질문이 남아 다시 보낼 수 있다(자동 재시도 없음)', async () => {
    let calls = 0
    server.use(http.post('/api/chat', () => {
      calls += 1
      return fail(503, 'AGENT-9001')
    }))
    const { box, send } = setup()
    await userEvent.type(box, '행 잠금')
    await userEvent.click(send())
    const alerts = await screen.findAllByRole('alert')
    expect(alerts.length).toBeGreaterThan(0)
    expect(alerts[0]).toHaveTextContent('지금은 답변할 수 없습니다. 잠시 후 다시 시도해 주세요.')
    expect(box).toHaveValue('행 잠금')
    await new Promise((r) => setTimeout(r, 50))
    expect(calls).toBe(1)
    expect(send()).toHaveTextContent('다시 시도')
  })

  it('다시 시도하면 실패한 턴이 새 턴으로 바뀌고 성공하면 입력이 비워진다', async () => {
    server.use(http.post('/api/chat', () => fail(503, 'AGENT-9002')))
    const { box, send } = setup()
    await userEvent.type(box, '행 잠금은 어떻게 해?')
    await userEvent.click(send())
    await screen.findAllByRole('alert')
    server.resetHandlers()
    await userEvent.click(send())
    await screen.findByRole('link', { name: '[2]' })
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getAllByRole('region', { name: '내 질문' })).toHaveLength(1)
    await waitFor(() => expect(box).toHaveValue(''))
  })

  it('빈 질문은 서버로 보내지 않고 안내만 한다', async () => {
    let calls = 0
    server.use(http.post('/api/chat', () => {
      calls += 1
      return HttpResponse.json({ success: true, data: { answer: 'x', sources: [] } })
    }))
    const { box, send } = setup()
    await userEvent.type(box, '   ')
    await userEvent.click(send())
    expect(screen.getByRole('alert')).toHaveTextContent('질문을 입력해 주세요.')
    expect(calls).toBe(0)
    await userEvent.type(box, 'a')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('출처가 없으면 출처 영역이 보이지 않고 근거 없음이라 단정하지 않는다', async () => {
    const { box, send } = setup()
    await userEvent.type(box, '없는내용')
    await userEvent.click(send())
    await screen.findByText(/답하기 어렵습니다/)
    expect(screen.queryByRole('region', { name: '출처' })).not.toBeInTheDocument()
    expect(screen.queryByText(/근거 없음/)).not.toBeInTheDocument()
  })

  it('질문은 앞뒤 공백을 지워 보내고, 지난 질문을 함께 보내지 않는다(이어 묻기 없음)', async () => {
    const bodies: unknown[] = []
    server.use(http.post('/api/chat', async ({ request }) => {
      bodies.push(await request.json())
      return HttpResponse.json({ success: true, data: { answer: '답', sources: [] } })
    }))
    const { box, send } = setup()
    await userEvent.type(box, '  첫 질문  ')
    await userEvent.click(send())
    await waitFor(() => expect(box).toHaveValue(''))
    await userEvent.type(box, '둘째')
    await userEvent.click(send())
    await waitFor(() => expect(bodies).toHaveLength(2))
    expect(bodies).toEqual([{ question: '첫 질문' }, { question: '둘째' }])
    expect(within(screen.getAllByRole('region', { name: '내 질문' })[0]).getByText('첫 질문')).toBeInTheDocument()
  })
})
