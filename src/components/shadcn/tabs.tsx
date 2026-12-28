import * as RadixTabs from '@radix-ui/react-tabs'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export function Tabs(props: ComponentProps<typeof RadixTabs.Root>) {
  return <RadixTabs.Root {...props} />
}

/** 위에 1px `line` 기준선이 있는 탭 목록 */
export function TabsList({ className, ...rest }: ComponentProps<typeof RadixTabs.List>) {
  return <RadixTabs.List className={cn('flex flex-wrap gap-x-6 border-t border-line pt-0.5', className)} {...rest} />
}

/** 활성은 fg + 굵게(700), 비활성은 fg-muted. hover 는 글자를 한 단계 밝힌다 */
export function TabsTrigger({ className, ...rest }: ComponentProps<typeof RadixTabs.Trigger>) {
  return (
    <RadixTabs.Trigger
      className={cn(
        'min-h-11 border-0 bg-transparent p-0 text-md font-normal text-fg-muted transition-colors hover:text-fg-soft',
        'data-[state=active]:font-bold data-[state=active]:text-fg',
        className,
      )}
      {...rest}
    />
  )
}

export function TabsContent(props: ComponentProps<typeof RadixTabs.Content>) {
  return <RadixTabs.Content {...props} />
}
