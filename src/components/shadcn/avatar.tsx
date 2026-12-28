import { cn } from '@/lib/cn'

const COLORS = [
  'bg-avatar-1',
  'bg-avatar-2',
  'bg-avatar-3',
  'bg-avatar-4',
  'bg-avatar-5',
  'bg-avatar-6',
] as const

/** 이름 → 0..5 (결정적 해시) */
export function avatarColorIndex(name: string): number {
  let h = 0
  for (const ch of name) h = (h * 31 + (ch.codePointAt(0) ?? 0)) >>> 0
  return h % COLORS.length
}

export type AvatarProps = {
  name: string
  size?: 'sm' | 'md'
  className?: string
}

export function Avatar({ name, size = 'md', className }: AvatarProps) {
  const initial = Array.from(name.trim())[0] ?? '?'
  return (
    <span
      {...(name.trim() ? { role: 'img', 'aria-label': name } : { 'aria-hidden': true })}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-bold text-canvas',
        COLORS[avatarColorIndex(name)],
        size === 'sm' ? 'h-6 w-6 text-xs' : 'h-8 w-8 text-base',
        className,
      )}
    >
      <span aria-hidden="true">{initial}</span>
    </span>
  )
}
