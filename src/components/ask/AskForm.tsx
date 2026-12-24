import { useId } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { Banner, Button, Textarea } from '@/components/ui'

export type AskFormProps = {
  question: string
  onQuestionChange: (value: string) => void
  onSubmit: () => void
  /** 답을 기다리는 중 — 다시 보낼 수 없고 입력은 잠기지만 질문은 지우지 않는다 */
  pending?: boolean
  /** 실패 안내 문구. 질문은 그대로 남아 있어 다시 보낼 수 있다 */
  error?: string
}

/** 질문 입력. 보내기는 버튼 또는 Ctrl/⌘+Enter */
export function AskForm({ question, onQuestionChange, onSubmit, pending = false, error }: AskFormProps) {
  const id = useId()
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!pending) onSubmit()
  }
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !e.nativeEvent.isComposing) {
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
        readOnly={pending}
        aria-busy={pending}
        placeholder="위키에 궁금한 것을 물어보세요. 예: 행 잠금은 어떻게 해?"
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
