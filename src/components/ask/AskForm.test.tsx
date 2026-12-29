import { fireEvent, render, screen, waitFor } from '@testing-library/react'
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

  it('한글 조합 중 Enter: 글자가 확정된 직후 한 번 보낸다(Windows 순서)', async () => {
    const { onSubmit } = setup()
    const box = screen.getByLabelText('질문')
    fireEvent.keyDown(box, { key: 'Enter', isComposing: true, keyCode: 229 })
    expect(onSubmit).not.toHaveBeenCalled() // 아직 확정 전
    fireEvent.compositionEnd(box)
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    await new Promise((r) => setTimeout(r, 30))
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('한글 조합 중 Enter: 같은 Enter 가 keydown 을 두 번 내도 한 번만 보낸다(Mac Chrome 순서)', async () => {
    const { onSubmit } = setup()
    const box = screen.getByLabelText('질문')
    fireEvent.keyDown(box, { key: 'Enter', isComposing: true, keyCode: 229 })
    fireEvent.compositionEnd(box)
    fireEvent.keyDown(box, { key: 'Enter', isComposing: false, keyCode: 13 })
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    await new Promise((r) => setTimeout(r, 30))
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('조합 중 다른 키를 누르면 대기를 취소한다', async () => {
    const { onSubmit } = setup()
    const box = screen.getByLabelText('질문')
    fireEvent.keyDown(box, { key: 'Enter', isComposing: true, keyCode: 229 })
    fireEvent.keyDown(box, { key: 'Escape' })
    fireEvent.compositionEnd(box)
    await new Promise((r) => setTimeout(r, 30))
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('조합 중 Enter 후 확정 전에 기다림 상태가 되면 보내지 않는다', async () => {
    const { onSubmit } = setup({ pending: true })
    const box = screen.getByLabelText('질문')
    fireEvent.keyDown(box, { key: 'Enter', isComposing: true, keyCode: 229 })
    fireEvent.compositionEnd(box)
    await new Promise((r) => setTimeout(r, 30))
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
