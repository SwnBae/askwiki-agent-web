import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FilterChip, Tag } from './tag'

describe('Tag', () => {
  it('읽기 칩에는 버튼이 없다', () => {
    render(<Tag>react</Tag>)
    expect(screen.getByText('react')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
  it('removable 은 이름 있는 ✕ 버튼으로 onRemove 호출', async () => {
    const onRemove = vi.fn()
    render(
      <Tag removable onRemove={onRemove}>
        react
      </Tag>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'react 태그 삭제' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
  })
})

describe('FilterChip', () => {
  it('aria-pressed 반영, 클릭 호출', async () => {
    const onClick = vi.fn()
    render(
      <FilterChip pressed onClick={onClick}>
        제목
      </FilterChip>,
    )
    const chip = screen.getByRole('button', { name: '제목' })
    expect(chip).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(chip)
    expect(onClick).toHaveBeenCalled()
  })
})
