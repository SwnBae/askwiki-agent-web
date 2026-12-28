import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../shadcn'
import { ConfirmDialog } from './ConfirmDialog'

const meta: Meta<typeof ConfirmDialog> = { title: '컴포넌트/현행/ConfirmDialog', component: ConfirmDialog }
export default meta
type Story = StoryObj<typeof ConfirmDialog>

function DangerDemo() {
  const [open, setOpen] = useState(true)
  return (
    <>
      <Button onClick={() => setOpen(true)}>다시 열기</Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="이 문서를 삭제할까요?"
        description="삭제한 문서는 목록에서 사라집니다."
        confirmLabel="삭제"
        onConfirm={() => setOpen(false)}
      />
    </>
  )
}

export const Danger: Story = { render: () => <DangerDemo /> }
