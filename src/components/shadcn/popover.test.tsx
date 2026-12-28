import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

describe('Popover', () => {
  it('트리거로 열고 Esc 로 닫는다', async () => {
    render(
      <Popover>
        <PopoverTrigger>더보기</PopoverTrigger>
        <PopoverContent>문서 수정</PopoverContent>
      </Popover>,
    )
    const trigger = screen.getByRole('button', { name: '더보기' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(trigger)
    expect(screen.getByText('문서 수정')).toBeInTheDocument()
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByText('문서 수정')).not.toBeInTheDocument()
  })
})
