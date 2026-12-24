import { render, screen } from '@testing-library/react'
import { Banner } from './banner'

describe('Banner', () => {
  it('error 는 role=alert', () => {
    render(<Banner tone="error">일시적으로 서비스를 이용할 수 없습니다.</Banner>)
    expect(screen.getByRole('alert')).toHaveTextContent('일시적으로 서비스를 이용할 수 없습니다.')
  })
  it('info 는 role=status', () => {
    render(<Banner>로그인이 만료되었습니다. 다시 로그인해 주세요.</Banner>)
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
