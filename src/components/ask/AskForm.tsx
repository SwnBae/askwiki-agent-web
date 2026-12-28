import { useId } from 'react'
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
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!pending) onSubmit()
  }
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // 한글 등 조합 중의 Enter(확정)는 보내지 않는다. 일부 브라우저는 조합 중 keyCode 229 를 쓴다
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && e.nativeEvent.keyCode !== 229) {
      e.preventDefault()
      if (!pending) onSubmit()
    }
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
