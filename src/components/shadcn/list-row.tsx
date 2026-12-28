import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export type ListRowProps = Omit<ComponentProps<'button'>, 'aria-pressed'> & { selected: boolean }

/**
 * 선택 행(참고 문서 목록 등). 기본 투명 → hover `surface-hover` → 선택 `accent-soft` + `accent-line` 테두리.
 * 눌림은 한 단계 내린다. DESIGN.md 「List row」
 */
export function ListRow({ selected, type = 'button', className, ...rest }: ListRowProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        'box-border flex min-h-12 w-full items-center justify-between gap-3 rounded-sm border px-3 py-2.5 text-left text-fg transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        selected
          ? 'border-accent-line bg-accent-soft enabled:hover:bg-accent-soft-hover enabled:active:bg-accent-soft-pressed'
          : 'border-transparent bg-transparent enabled:hover:bg-surface-hover enabled:active:bg-surface',
        className,
      )}
      {...rest}
    />
  )
}

/** 선택 표시(원 + 체크). 접근성 이름은 행이 가진다 */
export function SelectMark({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn('flex h-[22px] w-[22px] flex-none items-center justify-center rounded-full border', on ? 'border-accent' : 'border-line-strong')}
    >
      {on ? (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
          <path d="M4 12.5 L9.5 18 L20 6.5" />
        </svg>
      ) : null}
    </span>
  )
}
