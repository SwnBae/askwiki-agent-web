import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TOAST_DURATION, useToastStore } from './useToastStore'

beforeEach(() => {
  vi.useFakeTimers()
  useToastStore.getState().reset()
})
afterEach(() => vi.useRealTimers())

describe('useToastStore', () => {
  it('보여 주면 3초 뒤에 닫히고 문구는 남는다(사라지는 동안 글자가 비지 않게)', () => {
    useToastStore.getState().show('안녕')
    expect(useToastStore.getState()).toMatchObject({ open: true, message: '안녕' })
    vi.advanceTimersByTime(TOAST_DURATION - 1)
    expect(useToastStore.getState().open).toBe(true)
    vi.advanceTimersByTime(1)
    expect(useToastStore.getState()).toMatchObject({ open: false, message: '안녕' })
  })

  it('다시 보여 주면 타이머가 처음부터 다시 돈다', () => {
    useToastStore.getState().show('첫 번째')
    vi.advanceTimersByTime(2000)
    useToastStore.getState().show('두 번째')
    vi.advanceTimersByTime(2000)
    expect(useToastStore.getState()).toMatchObject({ open: true, message: '두 번째' })
    vi.advanceTimersByTime(1000)
    expect(useToastStore.getState().open).toBe(false)
  })

  it('hide 는 바로 닫는다', () => {
    useToastStore.getState().show('x')
    useToastStore.getState().hide()
    expect(useToastStore.getState().open).toBe(false)
  })
})
