import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TextField } from './TextField'

describe('TextField', () => {
  it('label 로 입력칸을 찾고 입력할 수 있다', async () => {
    render(<TextField label="ID" />)
    const input = screen.getByLabelText('ID')
    await userEvent.type(input, 'abc')
    expect(input).toHaveValue('abc')
    expect(input).not.toHaveAttribute('aria-invalid')
  })
  it('error 가 있으면 aria-invalid 와 aria-describedby 로 연결(role=alert 아님)', () => {
    render(<TextField label="ID" error="이미 사용 중인 ID입니다." hint="영문 소문자" />)
    const input = screen.getByLabelText('ID')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('이미 사용 중인 ID입니다. 영문 소문자')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
