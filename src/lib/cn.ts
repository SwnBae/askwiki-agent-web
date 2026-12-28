import { clsx } from 'clsx'
import type { ClassValue } from 'clsx'

/**
 * shadcn 의 `cn`. tailwind-merge 는 쓰지 않는다 — 우리 글자 크기 토큰(`text-md` 등)을 글자 색으로 오인해
 * 같이 쓴 클래스를 지울 수 있다. 덮어쓰기가 필요하면 `!` 접미사(`bg-surface-hover!`)를 쓴다.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}
