import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { RoleIcon } from './RoleIcon'
import type { ChatRole } from './RoleIcon'

/**
 * 아이콘 + 말풍선. 사용자는 오른쪽(아이콘도 오른쪽·면 `surface-raised`),
 * 에이전트는 왼쪽(아이콘 왼쪽·`surface` + 1px `line`). 말풍선 꼬리는 아이콘 쪽 모서리를 덜 둥글게 한다.
 */
export function ChatBubble({ role, children }: { role: ChatRole; children: ReactNode }) {
  const user = role === 'user'
  return (
    <section aria-label={user ? '내 질문' : '에이전트 답변'} className={cn('flex items-start gap-3', user && 'flex-row-reverse')}>
      <RoleIcon role={role} />
      <div
        className={cn(
          'min-w-0 rounded-lg px-4 py-3 text-base',
          user ? 'max-w-[80%] rounded-tr-sm bg-surface-raised text-fg whitespace-pre-wrap [overflow-wrap:anywhere]' : 'flex-1 rounded-tl-sm border border-line bg-surface text-fg',
        )}
      >
        {children}
      </div>
    </section>
  )
}
