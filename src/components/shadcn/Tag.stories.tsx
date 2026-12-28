import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FilterChip, Tag } from './tag'

const meta: Meta<typeof Tag> = { title: '컴포넌트/새(shadcn)/Tag · FilterChip', component: Tag, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Tag>

export const Tags: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Tag>인증</Tag>
        <Tag>RTR</Tag>
        <Tag>쿠키</Tag>
      </div>
      <div className="flex flex-wrap gap-2">
        <Tag removable onRemove={() => {}}>인증</Tag>
        <Tag removable onRemove={() => {}}>RTR</Tag>
      </div>
    </div>
  ),
}

function ChipsDemo() {
  const [on, setOn] = useState(['쿠키'])
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {['인증', 'RTR', '쿠키', 'JWT'].map((t) => (
          <FilterChip key={t} pressed={on.includes(t)} onClick={() => setOn((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]))}>
            {t}
          </FilterChip>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <FilterChip pressed={false} className="bg-surface-hover!">hover</FilterChip>
        <FilterChip pressed={false} disabled>비활성</FilterChip>
        <FilterChip pressed>선택</FilterChip>
      </div>
    </div>
  )
}
export const Chips: Story = { render: () => <ChipsDemo /> }
