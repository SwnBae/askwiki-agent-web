import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Banner } from '@/components/ui'
import { ERROR_MESSAGE } from '@/lib/errorMessages'
import type { ChatAnswer } from '@/types'
import { AnswerView } from './AnswerView'
import { AskForm } from './AskForm'
import { PendingNotice } from './PendingNotice'

// 화면 배치 후보(A·B·C). 같은 조각(AskForm·PendingNotice·AnswerView)을 다르게 놓은 것이다.
// 후보를 고르기 전에는 routes/ 에 적용하지 않는다. 서버 없이 고정 데이터로만 그린다.

// Storybook URL 인자는 영문·숫자만 받으므로 키는 영문, 화면 표시는 labels 로 한글을 쓴다
type State = 'idle' | 'pending' | 'answer' | 'noSources' | 'error'
const STATES: State[] = ['idle', 'pending', 'answer', 'noSources', 'error']
const STATE_LABELS: Record<State, string> = { idle: '처음', pending: '기다림', answer: '답변', noSources: '출처 없음', error: '오류' }

const QUESTION = '행 잠금은 어떻게 해?'
const WITH_SOURCES: ChatAnswer = {
  answer:
    '특정 행을 잠그려면 SELECT 문 끝에 `FOR UPDATE`를 붙이면 됩니다 [2].\n\n```sql\nSELECT * FROM account WHERE id = 1 FOR UPDATE;\n```\n\n다른 트랜잭션은 커밋 전까지 그 행을 바꿀 수 없습니다 [2][3].',
  sources: [
    { number: 2, title: '행 잠금 정리', link: 'http://localhost:5173/articles/10' },
    { number: 3, title: '트랜잭션 격리 수준', link: 'http://localhost:5173/articles/12' },
  ],
}
const NO_SOURCES: ChatAnswer = { answer: '위키에서 관련 내용을 찾지 못해 답하기 어렵습니다.', sources: [] }
const HISTORY = [
  { q: '트랜잭션 격리 수준이 뭐야?', a: { answer: '네 가지가 있습니다 [3].', sources: [{ number: 3, title: '트랜잭션 격리 수준', link: 'http://localhost:5173/articles/12' }] } },
  { q: '오늘 점심 뭐 먹지?', a: NO_SOURCES },
]

function resultOf(state: State) {
  if (state === 'pending') return <PendingNotice />
  if (state === 'answer') return <AnswerView {...WITH_SOURCES} />
  if (state === 'noSources') return <AnswerView {...NO_SOURCES} />
  return null
}

function useForm(state: State) {
  const [question, setQuestion] = useState(state === 'idle' ? '' : QUESTION)
  const props = {
    question,
    onQuestionChange: setQuestion,
    onSubmit: () => {},
    pending: state === 'pending',
    ...(state === 'error' ? { error: ERROR_MESSAGE.llmUnavailable } : {}),
  }
  return props
}

const NOTICE = '질문마다 따로 처리됩니다. 위의 기록은 참고용이며, 이어지는 대화가 아닙니다.'

/** A — 한 화면: 입력 위, 결과 아래. 새 질문을 보내면 결과가 바뀐다(기록 없음) */
function LayoutA({ state }: { state: State }) {
  const form = useForm(state)
  return (
    <main className="mx-auto flex max-w-[720px] flex-col gap-6 px-6 py-10">
      <h1 className="m-0 text-xl font-bold">질문하기</h1>
      <AskForm {...form} />
      {resultOf(state)}
    </main>
  )
}

/** B — 대화 기록형: 지난 질문·답변을 위에서 아래로 쌓고, 입력창은 맨 아래 */
function LayoutB({ state }: { state: State }) {
  const form = useForm(state)
  return (
    <main className="mx-auto flex min-h-[640px] max-w-[720px] flex-col gap-6 px-6 py-10">
      <h1 className="m-0 text-xl font-bold">질문하기</h1>
      <Banner>{NOTICE}</Banner>
      {state !== 'idle' &&
        HISTORY.map((h) => (
          <section key={h.q} className="flex flex-col gap-3">
            <p className="m-0 self-end rounded-lg bg-surface-raised px-4 py-2.5 text-base text-fg">{h.q}</p>
            <div className="rounded-lg border border-line bg-surface p-4">
              <AnswerView {...h.a} />
            </div>
          </section>
        ))}
      {state !== 'idle' && (
        <section className="flex flex-col gap-3">
          <p className="m-0 self-end rounded-lg bg-surface-raised px-4 py-2.5 text-base text-fg">{QUESTION}</p>
          {resultOf(state) ? <div className="rounded-lg border border-line bg-surface p-4">{resultOf(state)}</div> : null}
        </section>
      )}
      <div className="sticky bottom-0 mt-auto bg-canvas pt-2">
        <AskForm {...form} />
      </div>
    </main>
  )
}

/** C — 좌우 분할: 왼쪽에 입력과 지난 질문 목록, 오른쪽에 선택한 답변과 출처 */
function LayoutC({ state }: { state: State }) {
  const form = useForm(state)
  return (
    <main className="mx-auto grid max-w-[1080px] grid-cols-[360px_1fr] gap-8 px-6 py-10">
      <aside className="flex flex-col gap-5">
        <h1 className="m-0 text-xl font-bold">질문하기</h1>
        <AskForm {...form} />
        {state !== 'idle' && (
          <div>
            <h2 className="m-0 mb-2 text-sm font-medium text-fg-muted">지난 질문</h2>
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {[QUESTION, ...HISTORY.map((h) => h.q)].map((q, i) => (
                <li key={q} className={`rounded-sm border px-3 py-2.5 text-base ${i === 0 ? 'border-accent-line bg-accent-soft' : 'border-transparent text-fg-soft'}`}>
                  {q}
                </li>
              ))}
            </ul>
            <p className="m-0 mt-2 text-sm text-fg-muted">{NOTICE}</p>
          </div>
        )}
      </aside>
      <section className="min-h-[360px] rounded-lg border border-line bg-surface p-6">
        {state === 'idle' || state === 'error' ? (
          <p className="m-0 text-base text-fg-muted">{state === 'error' ? '답변이 없습니다. 왼쪽에서 다시 시도해 주세요.' : '질문하면 답변과 출처가 여기에 나옵니다.'}</p>
        ) : (
          resultOf(state)
        )}
      </section>
    </main>
  )
}

const meta: Meta<{ state: State }> = {
  title: '화면 후보/질문하기',
  parameters: { layout: 'fullscreen' },
  argTypes: { state: { control: { type: 'inline-radio', labels: STATE_LABELS }, options: STATES } },
  args: { state: 'answer' },
}
export default meta
type Story = StoryObj<{ state: State }>

export const A_한화면: Story = { name: 'A · 한 화면(입력 위·결과 아래)', render: ({ state }) => <LayoutA state={state} /> }
export const B_대화기록형: Story = { name: 'B · 대화 기록형(기록 쌓기·입력 아래)', render: ({ state }) => <LayoutB state={state} /> }
export const C_좌우분할: Story = { name: 'C · 좌우 분할(왼쪽 입력·기록, 오른쪽 답변)', render: ({ state }) => <LayoutC state={state} /> }
