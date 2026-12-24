import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/** DESIGN.md 「Button」. hover 는 면을 한 단계 올리고 눌림은 한 단계 내린다. 포커스 링은 전역(index.css)이 그린다 */
export const buttonVariants = cva(
  'inline-flex min-h-11 items-center justify-center rounded-sm font-[inherit] whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'border border-line-strong bg-surface px-5 text-md font-bold text-brand-fg enabled:hover:bg-surface-hover enabled:active:bg-surface-raised',
        accent:
          'border border-accent-line bg-accent-soft px-5 text-md font-bold text-accent enabled:hover:border-accent enabled:hover:bg-accent-soft-hover enabled:active:bg-accent-soft-pressed',
        secondary:
          'border border-line-strong bg-transparent px-4 text-md font-bold text-fg enabled:hover:bg-surface-hover enabled:active:bg-surface',
        danger:
          'border-0 bg-danger px-5 text-md font-bold text-canvas enabled:hover:bg-danger-hover enabled:active:bg-danger-pressed',
        ghost:
          'border-0 bg-transparent px-3 text-base text-fg-muted enabled:hover:bg-surface-hover enabled:hover:text-fg enabled:active:bg-surface',
        text: 'min-h-10 border-0 bg-transparent px-2 text-base text-fg-muted enabled:hover:text-fg enabled:active:text-fg-soft',
      },
    },
    defaultVariants: { variant: 'primary' },
  },
)

export type ButtonProps = ComponentProps<'button'> & VariantProps<typeof buttonVariants>

export function Button({ variant, type = 'button', className, ...rest }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant }), className)} {...rest} />
}
