import { render, screen } from '@testing-library/react'
import { Avatar, avatarColorIndex } from './avatar'

describe('Avatar', () => {
  it('이름 첫 글자와 접근 가능한 이름', () => {
    render(<Avatar name="김위키" />)
    const img = screen.getByRole('img', { name: '김위키' })
    expect(img).toHaveTextContent('김')
  })
  it('색은 이름에 대해 결정적이고 avatar-1..6 중 하나', () => {
    expect(avatarColorIndex('user_a')).toBe(avatarColorIndex('user_a'))
    const i = avatarColorIndex('user_a')
    expect(i).toBeGreaterThanOrEqual(0)
    expect(i).toBeLessThan(6)
    render(<Avatar name="user_a" size="sm" />)
    expect(screen.getByRole('img')).toHaveClass(`bg-avatar-${i + 1}`, 'h-6')
  })
})
