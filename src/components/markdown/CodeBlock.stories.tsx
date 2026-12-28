import type { Meta, StoryObj } from '@storybook/react-vite'
import { MarkdownView } from './MarkdownView'
import { PierreCodeBlock } from './PierreCodeBlock'
import type { PierreCodeVariant } from './PierreCodeBlock'

// 코드 블록 후보. 현재(highlight.js)와 Pierre(@pierre/diffs) 3종을 같은 코드로 나란히 본다. 합의 전에는 MarkdownView 에 연결하지 않는다.

const SQL = `-- 특정 행을 잠근다
SELECT * FROM account
 WHERE id = 1
 FOR UPDATE;`
const TS = `async function ask(question: string): Promise<ChatAnswer> {
  const res = await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ question }) })
  if (!res.ok) throw new Error(\`요청 실패: \${res.status}\`) // 아주 긴 줄은 가로로 스크롤되거나 줄바꿈된다 ........................................
  return (await res.json()).data
}`
const UNKNOWN = `$ run --foo
이 언어는 알 수 없는 블록입니다
arr[1] = 2`

const CASES = [
  { title: 'SQL', lang: 'sql', code: SQL },
  { title: 'TypeScript(긴 줄)', lang: 'ts', code: TS },
  { title: '언어 없음/모르는 언어', lang: 'text', code: UNKNOWN },
]

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="m-0 text-sm font-medium text-fg-muted">{label}</h2>
      {children}
    </section>
  )
}

function Compare() {
  const variants: { key: PierreCodeVariant; label: string }[] = [
    { key: 'plain', label: 'P1 · 최소(헤더·줄 번호 없음)' },
    { key: 'header', label: 'P2 · 언어 헤더 + 줄 번호' },
    { key: 'wrap', label: 'P3 · 최소 + 긴 줄 줄바꿈' },
  ]
  return (
    <div className="mx-auto flex w-[720px] flex-col gap-8 py-8">
      {CASES.map((c) => (
        <div key={c.title} className="flex flex-col gap-3">
          <h1 className="m-0 text-lg font-bold">{c.title}</h1>
          <Section label="현재 · highlight.js (MarkdownView)">
            <MarkdownView source={'```' + (c.lang === 'text' ? '' : c.lang) + '\n' + c.code + '\n```'} />
          </Section>
          {variants.map((v) => (
            <Section key={v.key} label={v.label}>
              <PierreCodeBlock code={c.code} lang={c.lang} variant={v.key} />
            </Section>
          ))}
        </div>
      ))}
    </div>
  )
}

const meta: Meta = { title: '후보/코드 블록(Pierre)', parameters: { layout: 'fullscreen' } }
export default meta

export const 비교: StoryObj = { render: () => <Compare /> }
