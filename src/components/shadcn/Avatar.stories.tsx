import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from './avatar'

const meta: Meta<typeof Avatar> = { title: '컴포넌트/새(shadcn)/Avatar', component: Avatar, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Avatar>

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        {['가나', 'A', 'B', 'C', 'D', '홍길동'].map((n) => <Avatar key={n} name={n} />)}
      </div>
      <div className="flex items-center gap-2">
        {['가나', 'A', 'B', 'C', 'D', '홍길동'].map((n) => <Avatar key={n} name={n} size="sm" />)}
      </div>
    </div>
  ),
}
