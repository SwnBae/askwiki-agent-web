import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from '@/components/ui'
import { Button } from './button'
import { Input } from './input'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

const meta: Meta = { title: '컴포넌트/새(shadcn)/Popover', component: Popover }
export default meta
type Story = StoryObj

export const Open: Story = {
  name: 'Approve 명단 (그림자 없음 · 선으로 구분)',
  render: () => (
    <div className="h-[340px] w-[420px]">
      <Popover defaultOpen>
        <PopoverTrigger asChild>
          <Button variant="primary">Approve한 사람 6명 보기</Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-[260px]">
          <Input type="search" placeholder="이름 검색" className="mb-2" />
          {['B', 'C', 'D'].map((n) => (
            <div key={n} className="flex min-h-12 items-center gap-3">
              <Avatar name={n} />
              <span className="flex-1 text-base">{n}</span>
              <Button variant="text">취소</Button>
            </div>
          ))}
        </PopoverContent>
      </Popover>
    </div>
  ),
}

const LEGEND: { part: string; token: string; desc: string }[] = [
  { part: '바깥 선(테두리)', token: 'line-strong #4a4a51', desc: '팝오버를 둘러싼 1px 선. 그림자 대신 이 선이 면을 구분한다' },
  { part: '팝오버 면', token: 'surface-raised #242427', desc: '바탕(canvas)보다 한 단계 밝은 면' },
  { part: '바탕', token: 'canvas #19191b', desc: '페이지 바탕' },
]

export const Anatomy: Story = {
  name: '선 구조 설명',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="flex flex-wrap items-start gap-10 p-8">
      <div className="rounded-lg bg-canvas p-10">
        {/* 선이 잘 보이도록 4배 확대해서 같은 구조를 그린다 */}
        <div className="relative w-[300px] rounded-[14px] border-4 border-line-strong bg-surface-raised p-6 text-sm text-fg">
          <span className="absolute -top-8 left-0 text-xs text-fg-soft">① 바깥 선 4배 확대</span>
          팝오버 내용
          <div className="mt-3 rounded-md border border-line-strong bg-canvas px-3 py-2 text-fg-muted">이름 검색</div>
        </div>
      </div>
      <ul className="m-0 flex max-w-[420px] list-none flex-col gap-4 p-0">
        {LEGEND.map((l) => (
          <li key={l.part}>
            <div className="text-sm text-fg"><b>{l.part}</b> — {l.token}</div>
            <div className="text-xs text-fg-muted">{l.desc}</div>
          </li>
        ))}
        <li className="text-xs text-fg-muted">선이 약하게 느껴지면 한 단계 밝은 선(예: #5a5a62)으로 올릴 수 있다. 알려 주세요.</li>
      </ul>
    </div>
  ),
}
