import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TextArea } from './TextArea'

describe('TextArea', () => {
  it('입력과 label 연결', async () => {
    render(<TextArea label="본문" />)
    const area = screen.getByLabelText('본문')
    await userEvent.type(area, '안녕')
    expect(area).toHaveValue('안녕')
  })
  it('error 시 aria-invalid', () => {
    render(<TextArea label="본문" error="필수입니다" />)
    const area = screen.getByLabelText('본문')
    expect(area).toHaveAttribute('aria-invalid', 'true')
    expect(area).toHaveAccessibleDescription('필수입니다')
  })
})
