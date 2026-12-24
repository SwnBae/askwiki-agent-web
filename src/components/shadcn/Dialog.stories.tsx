import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from './dialog'

const meta: Meta = { title: '컴포넌트/새(shadcn)/Dialog', component: Dialog }
export default meta
type Story = StoryObj

function ConfirmDemo() {
  const [open, setOpen] = useState(true)
  return (
    <>
      <Button onClick={() => setOpen(true)}>다시 열기</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="top-[180px] w-[360px]">
          <DialogTitle className="mb-5">이 문서를 삭제할까요?</DialogTitle>
          <DialogDescription>삭제한 문서는 목록에서 사라집니다.</DialogDescription>
          <DialogFooter className="mt-0">
            <Button variant="text" onClick={() => setOpen(false)}>취소</Button>
            <Button variant="danger" onClick={() => setOpen(false)}>삭제</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
export const Confirm: Story = { name: '확인 창 (위험)', render: () => <ConfirmDemo /> }

function FormDemo() {
  const [open, setOpen] = useState(true)
  return (
    <>
      <Button onClick={() => setOpen(true)}>다시 열기</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>참고 문서</DialogTitle>
          <div className="text-sm text-fg-muted">창 내용 자리 — 폭 480, 안쪽 24, 제목 heading-lg</div>
          <DialogFooter>
            <Button variant="text" onClick={() => setOpen(false)}>취소</Button>
            <Button variant="accent" onClick={() => setOpen(false)}>적용</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
export const WithForm: Story = { name: '편집 창 (accent 주 동작)', render: () => <FormDemo /> }
