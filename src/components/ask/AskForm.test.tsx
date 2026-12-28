import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AskForm } from './AskForm'

const setup = (props: Partial<React.ComponentProps<typeof AskForm>> = {}) => {
  const onSubmit = vi.fn()
  const onQuestionChange = vi.fn()
  render(<AskForm question="행 잠금" onQuestionChange={onQuestionChange} onSubmit={onSubmit} {...props} />)
  return { onSubmit, onQuestionChange }
}

describe('AskForm', () => {
  it('버튼으로 보낸다', async () => {
    const { onSubmit } = setup()
    await userEvent.click(screen.getByRole('button', { name: '질문하기' }))
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('Enter 로 보내고, 줄바꿈이 끼어들지 않는다', async () => {
    const { onSubmit, onQuestionChange } = setup()
    await userEvent.click(screen.getByLabelText('질문'))
    await userEvent.keyboard('{Enter}')
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onQuestionChange).not.toHaveBeenCalled() // 줄바꿈이 입력되지 않았다
  })

  it('Shift+Enter 는 보내지 않고 줄바꿈이다', async () => {
    const { onSubmit, onQuestionChange } = setup()
    await userEvent.click(screen.getByLabelText('질문'))
    await userEvent.keyboard('{Shift>}{Enter}{/Shift}')
    expect(onSubmit).not.toHaveBeenCalled()
    expect(onQuestionChange).toHaveBeenCalledWith('행 잠금\n')
  })

  it('한글 조합 중의 Enter 는 보내지 않는다', () => {
    const { onSubmit } = setup()
    const box = screen.getByLabelText('질문')
    fireEvent.keyDown(box, { key: 'Enter', isComposing: true })
    fireEvent.keyDown(box, { key: 'Enter', keyCode: 229 })
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('기다리는 중에는 버튼이 막히고 Enter 로도 보낼 수 없다', async () => {
    const { onSubmit } = setup({ pending: true })
    expect(screen.getByRole('button', { name: '답변 찾는 중…' })).toBeDisabled()
    await userEvent.click(screen.getByLabelText('질문'))
    await userEvent.keyboard('{Enter}')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('오류가 있으면 문구와 「다시 시도」를 보이고 질문은 남는다', () => {
    setup({ error: '지금은 답변할 수 없습니다. 잠시 후 다시 시도해 주세요.' })
    expect(screen.getByRole('alert')).toHaveTextContent('지금은 답변할 수 없습니다')
    expect(screen.getByRole('button', { name: '다시 시도' })).toBeEnabled()
    expect(screen.getByLabelText('질문')).toHaveValue('행 잠금')
  })
})
