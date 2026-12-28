import { useState } from 'react'
import { AskForm, Conversation } from '@/components/ask'
import type { Turn } from '@/components/ask'
import { describeApiError, ERROR_MESSAGE } from '@/lib/errorMessages'
import { useAskQuestion } from '@/queries/useAskQuestion'

/**
 * 질문하기(대화 기록형). 기록은 이 컴포넌트의 state 에만 있어 새로고침하면 사라진다.
 * 질문마다 서버에 따로 보내며(이어 묻기 불가), 답이 오기 전에는 다시 보낼 수 없다.
 * 보내면 입력창을 바로 비우고, 실패하면 그 질문을 입력창에 되돌려 놓는다(다시 시도·수정용).
 */
export function AskPage() {
  const ask = useAskQuestion()
  const [turns, setTurns] = useState<Turn[]>([])
  const [question, setQuestion] = useState('')
  const [emptyError, setEmptyError] = useState(false)
  const [nextId, setNextId] = useState(1)

  const last = turns.at(-1)
  const failure = last?.status === 'error' ? last.error : undefined

  const submit = () => {
    if (ask.isPending) return
    const text = question.trim()
    if (!text) {
      setEmptyError(true)
      return
    }
    setEmptyError(false)
    const id = nextId
    setNextId(id + 1)
    // 다시 시도: 직전의 실패한 턴은 지우고 같은 질문으로 새 턴을 만든다
    setTurns((all) => [...(all.at(-1)?.status === 'error' ? all.slice(0, -1) : all), { id, question: text, status: 'pending' }])
    setQuestion('') // 보내는 즉시 비운다 — 말풍선에 질문이 남는다
    ask.mutate(
      { question: text },
      {
        onSuccess: (answer) => {
          setTurns((all) => all.map((t) => (t.id === id ? { id, question: text, status: 'done', answer } : t)))
        },
        onError: (e) => {
          setTurns((all) => all.map((t) => (t.id === id ? { id, question: text, status: 'error', error: describeApiError(e) } : t)))
          // 기다리는 사이 새로 쓴 글이 없으면 실패한 질문을 되돌려 놓는다(있으면 덮어쓰지 않는다)
          setQuestion((current) => (current === '' ? text : current))
        },
      },
    )
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-[760px] flex-col gap-6 px-6 pt-10">
      <h1 className="m-0 text-xl font-bold">질문하기</h1>
      <Conversation turns={turns} />
      <div className="sticky bottom-0 mt-auto bg-canvas pt-2 pb-6">
        <AskForm
          question={question}
          onQuestionChange={(v) => {
            setQuestion(v)
            setEmptyError(false)
          }}
          onSubmit={submit}
          pending={ask.isPending}
          {...(emptyError ? { error: ERROR_MESSAGE.questionRequired } : failure ? { error: failure } : {})}
        />
      </div>
    </main>
  )
}
