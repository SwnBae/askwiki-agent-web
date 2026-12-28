import { useState } from 'react'
import { AskForm, Conversation } from '@/components/ask'
import type { Turn } from '@/components/ask'
import { describeApiError, ERROR_MESSAGE } from '@/lib/errorMessages'
import { useAskQuestion } from '@/queries/useAskQuestion'

/**
 * 질문하기(대화 기록형). 기록은 이 컴포넌트의 state 에만 있어 새로고침하면 사라진다.
 * 질문마다 서버에 따로 보내며(이어 묻기 불가), 답이 오기 전에는 다시 보낼 수 없다.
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
    ask.mutate(
      { question: text },
      {
        onSuccess: (answer) => {
          setTurns((all) => all.map((t) => (t.id === id ? { id, question: text, status: 'done', answer } : t)))
          setQuestion('') // 성공해야 입력을 비운다 — 실패하면 질문이 남아 다시 보낼 수 있다
        },
        onError: (e) => {
          setTurns((all) => all.map((t) => (t.id === id ? { id, question: text, status: 'error', error: describeApiError(e) } : t)))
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
