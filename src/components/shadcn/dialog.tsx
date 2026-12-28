import * as RadixDialog from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export const Dialog = RadixDialog.Root
export const DialogTrigger = RadixDialog.Trigger
export const DialogClose = RadixDialog.Close

/** 뒤는 black/60 으로 덮고, 창은 `surface-raised` + 1px `line-strong`. 폭 480, 위에서 96px, 그림자 없음 */
export function DialogContent({ className, children, ...rest }: ComponentProps<typeof RadixDialog.Content>) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-20 bg-black/60" />
      <RadixDialog.Content
        className={cn(
          'fixed left-1/2 top-[96px] z-30 box-border max-h-[calc(100vh-120px)] w-[480px] max-w-[calc(100%-40px)] -translate-x-1/2 overflow-auto rounded-lg border border-line-strong bg-surface-raised p-6 text-fg outline-none',
          className,
        )}
        {...rest}
      >
        {children}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  )
}

export function DialogTitle({ className, ...rest }: ComponentProps<typeof RadixDialog.Title>) {
  return <RadixDialog.Title className={cn('m-0 mb-3.5 text-xl font-bold text-fg', className)} {...rest} />
}

export function DialogDescription({ className, ...rest }: ComponentProps<typeof RadixDialog.Description>) {
  return <RadixDialog.Description className={cn('m-0 mb-5 text-base text-fg-soft', className)} {...rest} />
}

export function DialogFooter({ className, ...rest }: ComponentProps<'div'>) {
  return <div className={cn('mt-4 flex justify-end gap-2', className)} {...rest} />
}
