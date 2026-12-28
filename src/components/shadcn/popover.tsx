import * as RadixPopover from '@radix-ui/react-popover'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export const Popover = RadixPopover.Root
export const PopoverTrigger = RadixPopover.Trigger
export const PopoverAnchor = RadixPopover.Anchor
export const PopoverClose = RadixPopover.Close

/** `surface-raised` + 1px `line-strong`, 그림자 없음 */
export function PopoverContent({ className, align = 'end', sideOffset = 4, ...rest }: ComponentProps<typeof RadixPopover.Content>) {
  return (
    <RadixPopover.Portal>
      <RadixPopover.Content
        align={align}
        sideOffset={sideOffset}
        className={cn('z-20 rounded-lg border border-line-strong bg-surface-raised p-3.5 text-fg outline-none', className)}
        {...rest}
      />
    </RadixPopover.Portal>
  )
}
