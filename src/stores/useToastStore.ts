import { create } from 'zustand'

/** 토스트가 떠 있는 시간(ms) */
export const TOAST_DURATION = 3000

interface ToastState {
  /** 마지막으로 보여 준 문구(사라지는 동안에도 남겨 글자가 갑자기 비지 않게 한다) */
  message: string
  open: boolean
  show: (message: string) => void
  hide: () => void
  /** 테스트용: 문구까지 비운다 */
  reset: () => void
}

let timer: ReturnType<typeof setTimeout> | undefined

/** 한 번에 하나만 보여 주는 3초 토스트. 새로 보여 주면 타이머가 처음부터 다시 돈다 */
export const useToastStore = create<ToastState>()((set) => ({
  message: '',
  open: false,
  show(message) {
    clearTimeout(timer)
    set({ message, open: true })
    timer = setTimeout(() => set({ open: false }), TOAST_DURATION)
  },
  hide() {
    clearTimeout(timer)
    set({ open: false })
  },
  reset() {
    clearTimeout(timer)
    set({ message: '', open: false })
  },
}))
