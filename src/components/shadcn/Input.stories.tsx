import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field, Input, Textarea } from './input'

const meta: Meta<typeof Input> = { title: '컴포넌트/새(shadcn)/Input · Textarea', component: Input, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Input>

export const Fields: Story = {
  name: 'Field (기본 · 힌트 · 오류 · 비활성)',
  render: () => (
    <div className="flex w-[380px] flex-col gap-5">
      <Field label="제목">{(p) => <Input {...p} placeholder="문서 제목" />}</Field>
      <Field label="제목" hint="최대 100자">{(p) => <Input {...p} defaultValue="RTR 적용하다 막힌 점" />}</Field>
      <Field label="제목" error="제목을 입력해 주세요">{(p) => <Input {...p} defaultValue="" />}</Field>
      <Field label="제목">{(p) => <Input {...p} defaultValue="수정할 수 없음" disabled />}</Field>
      <Field label="본문">{(p) => <Textarea {...p} rows={4} placeholder="마크다운으로 본문을 입력하세요" />}</Field>
      <Field label="본문" error="본문을 입력해 주세요">{(p) => <Textarea {...p} rows={2} />}</Field>
    </div>
  ),
}

export const States: Story = {
  name: '상태 (hover · 포커스)',
  render: () => (
    <div className="flex w-[380px] flex-col gap-4">
      <div><div className="mb-1 text-xs text-fg-muted">기본</div><Input placeholder="검색" /></div>
      <div><div className="mb-1 text-xs text-fg-muted">hover — 테두리를 한 단계 밝힘</div><Input placeholder="검색" className="border-fg-disabled!" /></div>
      <div><div className="mb-1 text-xs text-fg-muted">포커스 — 2px 링</div><Input placeholder="검색" className="outline-2 outline-offset-2 outline-focus" /></div>
    </div>
  ),
}
