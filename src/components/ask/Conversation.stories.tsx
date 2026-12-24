import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { ERROR_MESSAGE } from '@/lib/errorMessages'
import type { ChatAnswer } from '@/types'
import { AskForm } from './AskForm'
import { ChatBubble } from './ChatBubble'
import { Conversation } from './Conversation'
import type { Turn } from './Conversation'

// 화면 배치는 B(대화 기록형)로 정해졌다. 말풍선·아이콘 모양을 합의하는 스토리이며, 합의 전에는 routes/ 에 적용하지 않는다.

const WITH_SOURCES: ChatAnswer = {
  answer:
    '특정 행을 잠그려면 SELECT 문 끝에 `FOR UPDATE`를 붙이면 됩니다 [2].\n\n```sql\nSELECT * FROM account WHERE id = 1 FOR UPDATE;\n```\n\n다른 트랜잭션은 커밋 전까지 그 행을 바꿀 수 없습니다 [2][3].',
  sources: [
    { number: 2, title: '행 잠금 정리', link: 'http://localhost:5173/articles/10' },
    { number: 3, title: '트랜잭션 격리 수준', link: 'http://localhost:5173/articles/12' },
  ],
}
const NO_SOURCES: ChatAnswer = { answer: '위키에서 관련 내용을 찾지 못해 답하기 어렵습니다.', sources: [] }

const DONE: Turn[] = [
  { id: 1, question: '트랜잭션 격리 수준이 뭐야?', status: 'done', answer: { answer: '네 가지가 있습니다 [3].', sources: [{ number: 3, title: '트랜잭션 격리 수준', link: 'http://localhost:5173/articles/12' }] } },
  { id: 2, question: '오늘 점심 뭐 먹지?', status: 'done', answer: NO_SOURCES },
  { id: 3, question: '행 잠금은 어떻게 해?', status: 'done', answer: WITH_SOURCES },
]

type State = 'empty' | 'pending' | 'answer' | 'error'
const STATES: State[] = ['empty', 'pending', 'answer', 'error']
const LABELS: Record<State, string> = { empty: '처음', pending: '기다림', answer: '답변', error: '오류' }

function turnsOf(state: State): Turn[] {
  if (state === 'empty') return []
  if (state === 'pending') return [...DONE.slice(0, 2), { id: 3, question: '행 잠금은 어떻게 해?', status: 'pending' }]
  if (state === 'error') return [...DONE.slice(0, 2), { id: 3, question: '행 잠금은 어떻게 해?', status: 'error', error: ERROR_MESSAGE.llmUnavailable }]
  return DONE
}

function Page({ state }: { state: State }) {
  const [question, setQuestion] = useState(state === 'pending' || state === 'error' ? '행 잠금은 어떻게 해?' : '')
  return (
    <main className="mx-auto flex min-h-[720px] max-w-[760px] flex-col gap-6 px-6 py-10">
      <h1 className="m-0 text-xl font-bold">질문하기</h1>
      <Conversation turns={turnsOf(state)} />
      <div className="sticky bottom-0 mt-auto bg-canvas pt-2">
        <AskForm
          question={question}
          onQuestionChange={setQuestion}
          onSubmit={() => {}}
          pending={state === 'pending'}
          {...(state === 'error' ? { error: ERROR_MESSAGE.llmUnavailable } : {})}
        />
      </div>
    </main>
  )
}

const meta: Meta<{ state: State }> = {
  title: '화면/질문하기(대화 기록형)',
  parameters: { layout: 'fullscreen' },
  argTypes: { state: { control: { type: 'inline-radio', labels: LABELS }, options: STATES } },
  args: { state: 'answer' },
}
export default meta
type Story = StoryObj<{ state: State }>

export const 전체화면: Story = { render: ({ state }) => <Page state={state} /> }

export const 말풍선: Story = {
  render: () => (
    <div className="flex w-[640px] flex-col gap-4">
      <ChatBubble role="user">행 잠금은 어떻게 해?</ChatBubble>
      <ChatBubble role="agent">
        <p className="m-0">특정 행은 `FOR UPDATE` 를 씁니다.</p>
      </ChatBubble>
      <ChatBubble role="user">아주 긴 질문은 이렇게 줄이 바뀝니다. 아주 긴 질문은 이렇게 줄이 바뀝니다. 아주 긴 질문은 이렇게 줄이 바뀝니다. 아주 긴 질문은 이렇게 줄이 바뀝니다.</ChatBubble>
    </div>
  ),
}
