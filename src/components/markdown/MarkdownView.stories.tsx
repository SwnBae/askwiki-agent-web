import type { Meta, StoryObj } from '@storybook/react-vite'
import { MarkdownView } from './MarkdownView'

const meta: Meta<typeof MarkdownView> = { title: '컴포넌트/MarkdownView', component: MarkdownView, parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj<typeof MarkdownView>

const SOURCE = `## 코드 블록

특정 행을 잠그려면 \`FOR UPDATE\` 를 씁니다. 코드 블록은 Pierre(P3) — 헤더·줄 번호 없이 긴 줄은 줄바꿈합니다.

\`\`\`sql
-- 특정 행을 잠근다
SELECT * FROM account
 WHERE id = 1
 FOR UPDATE;
\`\`\`

\`\`\`ts
async function ask(question: string): Promise<ChatAnswer> {
  const res = await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ question }) }) // 아주 긴 줄은 줄바꿈된다 ........................................
  return (await res.json()).data
}
\`\`\`

\`\`\`
언어 표시 없는 블록
arr[1] = 2
\`\`\`
`

export const 코드블록: Story = { render: () => <div className="w-[720px]"><MarkdownView source={SOURCE} /></div> }
