import { useEffect, useRef } from 'react'
import type { ChatAnswer } from '@/types'
import { AnswerView } from './AnswerView'
import { ChatBubble } from './ChatBubble'
import { PendingNotice } from './PendingNotice'

/** 한 번의 질문과 그 결과. 질문마다 따로 처리되며 앞선 턴과 이어지지 않는다 */
export type Turn = {
  id: number
  question: string
} & (
  | { status: 'pending' }
  | { status: 'done'; answer: ChatAnswer }
  | { status: 'error'; error: string }
)

const INTRO = '위키에 궁금한 것을 물어보세요. 질문마다 따로 답변해서, 앞선 질문을 기억하지 못합니다. "그건 왜 그래?" 같은 이어 묻기는 되지 않아요.'

/** 대화 기록. 맨 위에 에이전트 안내 말풍선, 이어서 질문(오른쪽)·답변(왼쪽)이 쌓인다. 새 턴이 생기면 맨 아래로 스크롤한다 */
export function Conversation({ turns }: { turns: Turn[] }) {
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => {
    end.current?.scrollIntoView?.({ block: 'end', behavior: 'smooth' })
  }, [turns.length, turns.at(-1)?.status])

  return (
    <div className="flex flex-col gap-6">
      <ChatBubble role="agent">
        <p className="m-0 text-fg-soft">{INTRO}</p>
      </ChatBubble>
      {turns.map((t) => (
        <div key={t.id} className="flex flex-col gap-3">
          <ChatBubble role="user">{t.question}</ChatBubble>
          <ChatBubble role="agent">
            {t.status === 'pending' ? <PendingNotice bare /> : null}
            {t.status === 'done' ? <AnswerView {...t.answer} /> : null}
            {t.status === 'error' ? (
              <p role="alert" className="m-0 text-danger">
                {t.error}
              </p>
            ) : null}
          </ChatBubble>
        </div>
      ))}
      <div ref={end} className="scroll-mb-60" />
    </div>
  )
}
