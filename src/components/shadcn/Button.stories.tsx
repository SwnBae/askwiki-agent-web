import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './button'
import type { ButtonProps } from './button'

const meta: Meta<typeof Button> = { title: '컴포넌트/새(shadcn)/Button', component: Button, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Button>

type V = NonNullable<ButtonProps['variant']>
// 정적 화면에서는 hover·눌림을 볼 수 없어, 실제 컴포넌트에 같은 규칙의 클래스를 강제로 입혀 보여 준다(시연용)
const FORCED: Record<V, { hover: string; pressed: string }> = {
  primary: { hover: 'bg-surface-hover!', pressed: 'bg-surface-raised!' },
  accent: { hover: 'border-accent! bg-accent-soft-hover!', pressed: 'bg-accent-soft-pressed!' },
  secondary: { hover: 'bg-surface-hover!', pressed: 'bg-surface!' },
  danger: { hover: 'bg-danger-hover!', pressed: 'bg-danger-pressed!' },
  ghost: { hover: 'bg-surface-hover! text-fg!', pressed: 'bg-surface!' },
  text: { hover: 'text-fg!', pressed: 'text-fg-soft!' },
}
const NOTES: Record<V, string> = {
  primary: '보통 주 동작 (작성하기, 적용, 검색)',
  accent: '한 화면에 하나, 가장 중요한 동작 (테두리형)',
  secondary: '주 동작 옆 보조 (이전)',
  danger: '되돌릴 수 없는 동작 (삭제 확인)',
  ghost: '낮은 비중',
  text: '가장 낮은 비중 (취소, 더 보기)',
}

export const VariantsAndStates: Story = {
  name: '변형 · 상태',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="flex flex-col gap-6 p-8">
      <div className="grid grid-cols-[110px_repeat(5,auto)] items-center gap-x-5 gap-y-4">
        <div />
        {['기본', 'hover', '눌림', '포커스', '비활성'].map((l) => (
          <div key={l} className="text-xs text-fg-muted">{l}</div>
        ))}
        {(Object.keys(FORCED) as V[]).map((v) => (
          <div key={v} className="contents">
            <div className="text-sm text-fg">{v}</div>
            <Button variant={v}>작성하기</Button>
            <Button variant={v} className={FORCED[v].hover}>작성하기</Button>
            <Button variant={v} className={FORCED[v].pressed}>작성하기</Button>
            <Button variant={v} className="outline-2 outline-offset-2 outline-focus">작성하기</Button>
            <Button variant={v} disabled>작성하기</Button>
          </div>
        ))}
      </div>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-xs text-fg-muted">
        {(Object.keys(NOTES) as V[]).map((v) => (
          <li key={v}><b className="text-fg-soft">{v}</b> — {NOTES[v]}</li>
        ))}
      </ul>
    </div>
  ),
}

export const Playground: Story = { args: { children: '버튼', variant: 'primary' } }
