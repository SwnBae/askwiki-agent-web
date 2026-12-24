import { useToastStore } from '@/stores/useToastStore'

/**
 * 상단 중앙 알약 토스트(목업 후보 1): 위에서 내려왔다가 3초 뒤 올라간다. 앱 루트에 한 번만 둔다.
 * 보여 줄 문구가 생기기 전에는 아무것도 그리지 않는다(빈 live region 을 남기지 않는다).
 */
export function ToastHost() {
  const message = useToastStore((s) => s.message)
  const open = useToastStore((s) => s.open)
  if (!message) return null
  return (
    <div
      role="status"
      aria-live="polite"
      aria-hidden={open ? undefined : true}
      className={`pointer-events-none fixed left-1/2 top-6 z-50 -translate-x-1/2 transition-all duration-200 ease-out ${open ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'}`}
    >
      <div className="flex items-center gap-2 rounded-full border border-line-strong bg-surface-raised px-4 py-2.5 text-base text-fg">
        <span aria-hidden="true" className="text-accent">
          ✓
        </span>
        {message}
      </div>
    </div>
  )
}
