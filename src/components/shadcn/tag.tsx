import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export type TagProps = Omit<ComponentProps<'span'>, 'children'> & {
  children: string
  /** true 면 ✕ 버튼을 보인다 */
  removable?: boolean
  onRemove?: () => void
}

/** 태그 칩(읽기 전용 또는 삭제 가능). 높이 30, 알약 */
export function Tag({ children, removable, onRemove, className, ...rest }: TagProps) {
  return (
    <span
      className={cn('inline-flex h-[30px] items-center gap-1 rounded-full border border-line bg-surface px-3 text-sm text-fg-soft', className)}
      {...rest}
    >
      {children}
      {removable ? (
        <button
          type="button"
          aria-label={`${children} 태그 삭제`}
          onClick={onRemove}
          className="-mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full border-0 bg-transparent text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg active:bg-surface-raised"
        >
          <span aria-hidden="true">✕</span>
        </button>
      ) : null}
    </span>
  )
}

export type FilterChipProps = Omit<ComponentProps<'button'>, 'aria-pressed'> & {
  pressed: boolean
  /** sm = 목록 항목 안의 작은 칩(높이 30) */
  size?: 'default' | 'sm'
}

/** 필터 칩. 선택(`aria-pressed`)은 fg-muted 테두리 + surface-hover 면. 높이 32 */
export function FilterChip({ pressed, size = 'default', type = 'button', className, ...rest }: FilterChipProps) {
  return (
    <button
      type={type}
      aria-pressed={pressed}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-full border text-fg transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        size === 'sm' ? 'h-[30px] px-2.5 text-xs' : 'h-8 px-3 text-sm',
        pressed ? 'border-fg-muted bg-surface-hover' : 'border-line-strong bg-transparent enabled:hover:bg-surface-hover enabled:active:bg-surface',
        className,
      )}
      {...rest}
    />
  )
}
