import { useId, useRef } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { Banner, Button, Textarea } from '@/components/ui'

export type AskFormProps = {
  question: string
  onQuestionChange: (value: string) => void
  onSubmit: () => void
  /** 답을 기다리는 중 — 다시 보낼 수 없다(다음 질문을 미리 써 둘 수는 있다) */
  pending?: boolean
  /** 실패 안내 문구. 실패한 질문은 입력창에 되돌려 놓아 다시 보내거나 고칠 수 있다 */
  error?: string
}

/** 질문 입력. Enter 로 보내고 Shift+Enter 는 줄바꿈. 한글 조합 중의 Enter 는 보내지 않는다 */
export function AskForm({ question, onQuestionChange, onSubmit, pending = false, error }: AskFormProps) {
  const id = useId()
  // 최신 onSubmit 을 늘 부른다 — 조합이 끝난 뒤(지연 호출)에도 방금 확정된 글자가 담긴 상태로 보내려는 것
  const submitRef = useRef(onSubmit)
  submitRef.current = onSubmit
  const pendingRef = useRef(pending)
  pendingRef.current = pending
  // 한글 조합 중에 누른 Enter 의 시각(ms). 글자가 확정된 직후(compositionend)에 보낸다. 0 이면 없음
  const composeEnterAt = useRef(0)
  const waiting = () => Date.now() - composeEnterAt.current < 1000

  const send = () => {
    if (!pendingRef.current) submitRef.current()
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    send()
  }
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== 'Enter') {
      composeEnterAt.current = 0
      return
    }
    if (e.shiftKey) return // 줄바꿈
    if (e.nativeEvent.isComposing) {
      // 조합 중 Enter: 글자를 확정하는 키다. 확정이 끝나면 보낸다(줄바꿈은 IME 가 막는다)
      composeEnterAt.current = Date.now()
      return
    }
    e.preventDefault()
    if (waiting()) return // 같은 Enter 의 두 번째 keydown(일부 브라우저) — 조합이 끝나면 위에서 보낸다
    send()
  }
  const onCompositionEnd = () => {
    if (!waiting()) return
    // 확정된 글자가 상태에 반영된 뒤 보낸다
    setTimeout(() => {
      if (!waiting()) return
      composeEnterAt.current = 0
      send()
    }, 0)
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <label htmlFor={id} className="sr-only">
        질문
      </label>
      <Textarea
        id={id}
        rows={3}
        value={question}
        aria-busy={pending}
        placeholder="위키에 궁금한 것을 물어보세요. 예: 행 잠금은 어떻게 해?  (Enter 전송 · Shift+Enter 줄바꿈)"
        onChange={(e) => onQuestionChange(e.target.value)}
        onKeyDown={onKeyDown}
        onCompositionEnd={onCompositionEnd}
        onBlur={() => (composeEnterAt.current = 0)}
      />
      {error ? <Banner tone="error">{error}</Banner> : null}
      <div className="flex items-center justify-between gap-3">
        <p className="m-0 text-sm text-fg-muted">질문마다 따로 답변합니다. 앞선 질문을 기억하지 않아 이어 묻기는 되지 않습니다.</p>
        <Button type="submit" variant="accent" disabled={pending} className="flex-none">
          {pending ? '답변 찾는 중…' : error ? '다시 시도' : '질문하기'}
        </Button>
      </div>
    </form>
  )
}
