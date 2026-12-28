import { render, screen, within } from '@testing-library/react'
import { Conversation } from './Conversation'
import type { Turn } from './Conversation'

const link = 'http://localhost:5173/articles/10'
const turns: Turn[] = [
  { id: 1, question: '첫 질문', status: 'done', answer: { answer: '답 [2]', sources: [{ number: 2, title: '행 잠금 정리', link }] } },
  { id: 2, question: '둘째 질문', status: 'pending' },
  { id: 3, question: '셋째 질문', status: 'error', error: '지금은 답변할 수 없습니다. 잠시 후 다시 시도해 주세요.' },
]

describe('Conversation', () => {
  it('맨 위에 에이전트 안내(이어 묻기 불가)가 있다', () => {
    render(<Conversation turns={[]} />)
    expect(screen.getByRole('region', { name: '에이전트 답변' })).toHaveTextContent('앞선 질문을 기억하지 못합니다')
  })

  it('사용자 질문과 에이전트 답변을 이름으로 구분한다', () => {
    render(<Conversation turns={turns.slice(0, 1)} />)
    expect(within(screen.getByRole('region', { name: '내 질문' })).getByText('첫 질문')).toBeInTheDocument()
    expect(screen.getAllByRole('region', { name: '에이전트 답변' })).toHaveLength(2) // 안내 + 답변
    expect(screen.getByRole('link', { name: '[2]' })).toHaveAttribute('href', link)
  })

  it('기다림은 진행 표시, 오류는 alert 로 보인다', () => {
    render(<Conversation turns={turns.slice(1)} />)
    expect(screen.getByRole('status')).toHaveTextContent('답변을 만드는 중')
    expect(screen.getByRole('alert')).toHaveTextContent('지금은 답변할 수 없습니다')
    expect(screen.getByText('둘째 질문')).toBeInTheDocument()
    expect(screen.getByText('셋째 질문')).toBeInTheDocument()
  })
})
