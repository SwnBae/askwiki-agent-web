import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from './avatar'
import { ListRow, SelectMark } from './list-row'

const meta: Meta<typeof ListRow> = { title: '컴포넌트/새(shadcn)/ListRow', component: ListRow, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof ListRow>

const DOCS = [
  { id: 1, title: 'Refresh Token을 HttpOnly 쿠키에 담기', author: 'B' },
  { id: 2, title: 'Origin 검사로 CSRF 막기', author: 'C' },
  { id: 3, title: 'Access Token 만료 시간 정하기', author: 'B' },
]

function Demo() {
  const [on, setOn] = useState<number[]>([2])
  return (
    <div className="flex w-[440px] flex-col gap-1">
      {DOCS.map((d) => (
        <ListRow key={d.id} selected={on.includes(d.id)} onClick={() => setOn((s) => (s.includes(d.id) ? s.filter((x) => x !== d.id) : [...s, d.id]))}>
          <span className="flex min-w-0 items-center gap-3">
            <Avatar name={d.author} size="sm" />
            <span className="min-w-0">
              <span className="block text-md">{d.title}</span>
              <span className="mt-0.5 block text-xs text-fg-muted">{d.author}</span>
            </span>
          </span>
          <SelectMark on={on.includes(d.id)} />
        </ListRow>
      ))}
    </div>
  )
}
export const Selectable: Story = { name: '선택 행 (누르면 선택)', render: () => <Demo /> }

export const States: Story = {
  name: '상태 (기본 · hover · 눌림 · 선택 · 비활성)',
  render: () => (
    <div className="flex w-[440px] flex-col gap-1">
      <ListRow selected={false}>기본</ListRow>
      <ListRow selected={false} className="bg-surface-hover!">hover</ListRow>
      <ListRow selected={false} className="bg-surface!">눌림</ListRow>
      <ListRow selected>선택</ListRow>
      <ListRow selected={false} disabled>비활성</ListRow>
    </div>
  ),
}
