import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/** DESIGN.md 「Badge」. 의미 색은 상태 표시에만 쓰고 면을 채우지 않는다 */
export const badgeVariants = cva('inline-flex items-center rounded-xs px-2 py-0.5 text-xs whitespace-nowrap', {
  variants: {
    variant: {
      default: 'bg-surface-raised text-fg-muted',
      info: 'bg-info-soft text-info',
      success: 'bg-success-soft text-success',
      warning: 'bg-warning-soft text-warning',
      danger: 'bg-danger-soft text-danger',
    },
  },
  defaultVariants: { variant: 'default' },
})

export type BadgeProps = ComponentProps<'span'> & VariantProps<typeof badgeVariants>

export function Badge({ variant, className, ...rest }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...rest} />
}
