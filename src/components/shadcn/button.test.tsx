import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './button'

describe('Button', () => {
  it('type 기본값은 button', () => {
    render(<Button>확인</Button>)
    expect(screen.getByRole('button', { name: '확인' })).toHaveAttribute('type', 'button')
  })
  it('클릭하면 onClick 호출, disabled 면 호출 안 함', async () => {
    const onClick = vi.fn()
    const { rerender } = render(<Button onClick={onClick}>삭제</Button>)
    await userEvent.click(screen.getByRole('button', { name: '삭제' }))
    expect(onClick).toHaveBeenCalledTimes(1)
    rerender(
      <Button onClick={onClick} disabled>
        삭제
      </Button>,
    )
    await userEvent.click(screen.getByRole('button', { name: '삭제' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
  it('variant 별 토큰 클래스', () => {
    render(<Button variant="danger">위험</Button>)
    expect(screen.getByRole('button')).toHaveClass('bg-danger', 'text-canvas')
  })
})
