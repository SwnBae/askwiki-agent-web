import { cn } from '@/lib/cn'

export type ChatRole = 'user' | 'agent'

/** 말하는 쪽을 알려 주는 원형 아이콘. 사용자는 사람, 에이전트는 반짝임. 이름은 말풍선이 sr-only 로 읽어 준다 */
export function RoleIcon({ role, className }: { role: ChatRole; className?: string }) {
  const user = role === 'user'
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex h-9 w-9 flex-none items-center justify-center rounded-full border',
        user ? 'border-line-strong bg-surface-hover text-fg-soft' : 'border-accent-line bg-accent-soft text-accent',
        className,
      )}
    >
      {user ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
          <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
        </svg>
      )}
    </span>
  )
}
