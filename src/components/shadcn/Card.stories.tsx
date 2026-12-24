import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from './card'

const meta: Meta<typeof Card> = { title: '컴포넌트/새(shadcn)/Card', component: Card, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  render: () => (
    <Card className="w-[360px]">
      <div className="text-md font-bold">태그 지정</div>
      <div className="mt-2 text-sm text-fg-muted">surface 면 + 1px line, 안쪽 14, 그림자 없음. 카드 안에 카드는 쓰지 않는다.</div>
    </Card>
  ),
}
