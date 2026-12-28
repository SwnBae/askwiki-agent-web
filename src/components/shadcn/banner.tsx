import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

const bannerVariants = cva('m-0 whitespace-pre-line rounded-sm border bg-surface px-3 py-2.5 text-center text-sm', {
  variants: {
    tone: {
      info: 'border-line-strong text-fg-soft',
      error: 'border-danger text-danger',
    },
  },
  defaultVariants: { tone: 'info' },
})

export type BannerProps = VariantProps<typeof bannerVariants> & {
  children: ReactNode
  className?: string
}

/** error → role="alert"(danger 문구), info → role="status"(surface 박스). DESIGN.md 「Banner」 */
export function Banner({ tone = 'info', children, className }: BannerProps) {
  return (
    <p role={tone === 'error' ? 'alert' : 'status'} className={cn(bannerVariants({ tone }), className)}>
      {children}
    </p>
  )
}
