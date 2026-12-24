import type { Meta, StoryObj } from '@storybook/react-vite'
import { Banner } from './banner'

const meta: Meta<typeof Banner> = { title: '컴포넌트/새(shadcn)/Banner', component: Banner, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Banner>

export const Tones: Story = {
  render: () => (
    <div className="flex w-[420px] flex-col gap-3">
      <Banner>불러오는 중...</Banner>
      <Banner tone="error">문서 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</Banner>
    </div>
  ),
}
