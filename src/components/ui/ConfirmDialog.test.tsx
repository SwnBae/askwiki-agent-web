import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { ConfirmDialog } from './ConfirmDialog'

function Demo({ onConfirm, pending }: { onConfirm: () => void; pending?: boolean }) {
  const [open, setOpen] = useState(true)
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={setOpen}
      title="이 문서를 삭제할까요?"
      confirmLabel="삭제"
      onConfirm={onConfirm}
      pending={pending}
    />
  )
}

describe('ConfirmDialog', () => {
  it('제목이 이름인 dialog 로 열린다', () => {
    render(<Demo onConfirm={() => {}} />)
    expect(screen.getByRole('dialog', { name: '이 문서를 삭제할까요?' })).toBeInTheDocument()
  })
  it('확인 클릭 시 onConfirm 호출', async () => {
    const onConfirm = vi.fn()
    render(<Demo onConfirm={onConfirm} />)
    await userEvent.click(screen.getByRole('button', { name: '삭제' }))
    expect(onConfirm).toHaveBeenCalledTimes(1)
  })
  it('Esc 로 닫히고 onConfirm 은 호출되지 않는다', async () => {
    const onConfirm = vi.fn()
    render(<Demo onConfirm={onConfirm} />)
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(onConfirm).not.toHaveBeenCalled()
  })
  it('취소 클릭 시 닫힌다', async () => {
    render(<Demo onConfirm={() => {}} />)
    await userEvent.click(screen.getByRole('button', { name: '취소' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
  it('pending 이면 확인 버튼 비활성', () => {
    render(<Demo onConfirm={() => {}} pending />)
    expect(screen.getByRole('button', { name: '삭제' })).toBeDisabled()
  })
})
