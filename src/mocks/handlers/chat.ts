import { delay, http, HttpResponse } from 'msw'
import type { ChatAnswer } from '@/types'

/** 실제처럼 늦게 응답하는 시간(ms). 테스트에서는 0 으로 끈다 */
export const chatDelay = { ms: import.meta.env.MODE === 'test' ? 0 : 4000 }

const ok = (data: ChatAnswer) => HttpResponse.json({ success: true, data })
const fail = (status: number, code: string, message: string) =>
  HttpResponse.json({ success: false, error: { code, message } }, { status })

const origin = 'http://localhost:5173'

/** 질문에 든 낱말로 상황을 고른다. 데모용 약속이라 실제 서버 동작과 무관하다 */
export function pickChatResponse(question: string) {
  if (!question) return fail(400, 'AGENT-1001', '질문이 비어 있습니다.')
  if (question.includes('연결오류')) return fail(503, 'AGENT-9001', 'LLM 연결 실패')
  if (question.includes('검색오류')) return fail(503, 'AGENT-9002', '위키 검색 실패')
  if (question.includes('생성오류')) return fail(500, 'AGENT-9003', '답변 생성 실패')
  if (question.includes('빈답변')) return fail(500, 'AGENT-9004', '빈 답변')
  if (question.includes('없는내용')) {
    return ok({ answer: '위키에서 관련 내용을 찾지 못해 답하기 어렵습니다.', sources: [] })
  }
  if (question.includes('여러출처')) {
    return ok({
      answer: '락의 종류는 공유·배타 락으로 나뉩니다 [1, 3]. 대기 중인 트랜잭션은 순서대로 처리됩니다 [1][3].',
      sources: [
        { number: 1, title: '락 개요', link: `${origin}/articles/5` },
        { number: 3, title: '트랜잭션 격리 수준', link: `${origin}/articles/12` },
      ],
    })
  }
  if (question.includes('콜론출처')) {
    return ok({
      answer: '락은 공유 락과 배타 락이 있습니다 [5].\n\n참고 문서\n[5]: 락 개요\n[6]: 이 번호는 출처에 없습니다',
      sources: [{ number: 5, title: '락 개요', link: `${origin}/articles/5` }],
    })
  }
  if (question.includes('짝없음')) {
    return ok({
      answer: '이 내용은 문서에 있습니다 [2]. 다만 이 번호는 출처에 없습니다 [9]. 코드의 `arr[1]` 은 그대로 둡니다.\n\n```js\nconst x = arr[2]\n```',
      sources: [{ number: 2, title: '행 잠금 정리', link: `${origin}/articles/10` }],
    })
  }
  return ok({
    answer: '특정 행을 잠그려면 SELECT 문 끝에 `FOR UPDATE`를 붙이면 됩니다 [2].',
    sources: [{ number: 2, title: '행 잠금 정리', link: `${origin}/articles/10` }],
  })
}

export const chatHandlers = [
  http.post('/api/chat', async ({ request }) => {
    const body = (await request.json().catch(() => null)) as { question?: unknown } | null
    if (!body || typeof body.question !== 'string') return fail(400, 'COMM-1001', '요청 형식 오류')
    await delay(chatDelay.ms)
    return pickChatResponse(body.question.trim())
  }),
]
