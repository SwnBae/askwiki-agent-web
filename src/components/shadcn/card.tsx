import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/** `surface` + 1px `line`, 안쪽 14. 카드 안에 카드는 쓰지 않는다. DESIGN.md 「Card」 */
export function Card({ className, ...rest }: ComponentProps<'div'>) {
  return <div className={cn('rounded-lg border border-line bg-surface p-3.5', className)} {...rest} />
}
