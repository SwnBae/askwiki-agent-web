import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './badge'

const meta: Meta<typeof Badge> = { title: '컴포넌트/새(shadcn)/Badge', component: Badge, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Badge>

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <Badge>기본 6</Badge>
        <Badge variant="info">정보 · New</Badge>
        <Badge variant="success">성공 · 완료</Badge>
        <Badge variant="warning">경고 · 확인 필요</Badge>
        <Badge variant="danger">위험 · 삭제됨</Badge>
      </div>
      <div className="text-xs text-fg-muted">글자 옆 작은 표시(개수·상태). 의미 색은 상태 표시에만 쓰고 면을 채우지 않는다.</div>
    </div>
  ),
}
