import { render, screen, within } from '@testing-library/react'
import { AnswerView } from './AnswerView'

const link = 'http://localhost:5173/articles/10'

describe('AnswerView', () => {
  it('[2] 를 번호가 2인 출처 링크(새 탭)로 잇고 출처 목록은 받은 번호를 쓴다', () => {
    render(<AnswerView answer="특정 행은 `FOR UPDATE` 를 씁니다 [2]." sources={[{ number: 2, title: '행 잠금 정리', link }]} />)
    const cite = screen.getByRole('link', { name: '[2]' })
    expect(cite).toHaveAttribute('href', link)
    expect(cite).toHaveAttribute('target', '_blank')
    const list = screen.getByRole('region', { name: '출처' })
    expect(within(list).getByText('[2]')).toBeInTheDocument()
    expect(within(list).getByRole('link')).toHaveAttribute('target', '_blank')
  })

  it('출처가 없으면 출처 영역을 그리지 않는다', () => {
    render(<AnswerView answer="위키에서 찾지 못했습니다." sources={[]} />)
    expect(screen.queryByText('출처')).not.toBeInTheDocument()
    expect(screen.queryByText(/근거 없음/)).not.toBeInTheDocument()
  })

  it('짝 없는 번호와 코드 안의 숫자는 링크가 되지 않는다', () => {
    render(<AnswerView answer={'본문 [9] 와 `arr[1]`\n\n```js\nx[2]\n```'} sources={[{ number: 2, title: 't', link }]} />)
    expect(screen.getByText(/본문 \[9\]/)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: '[9]' })).not.toBeInTheDocument()
    expect(screen.getByText('arr[1]')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /\[2\]/ })).toHaveLength(1) // 출처 목록의 것만
  })

  it('[5]: 제목 처럼 콜론이 붙은 번호도 링크가 된다', () => {
    render(<AnswerView answer={'근거입니다 [5].\n\n[5]: 행 잠금 정리'} sources={[{ number: 5, title: '행 잠금 정리', link }]} />)
    const cites = screen.getAllByRole('link', { name: '[5]' })
    expect(cites).toHaveLength(2) // 본문 `[5]` + 콜론 형태 `[5]:`
    cites.forEach((a) => expect(a).toHaveAttribute('href', link))
    expect(screen.getAllByRole('link', { name: /\[5\]/ })).toHaveLength(3) // + 출처 목록
  })

  it('raw HTML 은 렌더하지 않는다', () => {
    const { container } = render(<AnswerView answer={'<script>alert(1)</script><b>x</b>'} sources={[]} />)
    expect(container.querySelector('script')).toBeNull()
  })
})
