import { File } from '@pierre/diffs/react'

export type PierreCodeVariant = 'plain' | 'header' | 'wrap'

const EXT: Record<string, string> = { sql: 'sql', js: 'js', javascript: 'js', ts: 'ts', typescript: 'ts', tsx: 'tsx', jsx: 'jsx', json: 'json', bash: 'sh', sh: 'sh', shell: 'sh', python: 'py', py: 'py', java: 'java', css: 'css', html: 'html', yaml: 'yml', yml: 'yml', md: 'md', markdown: 'md' }

/**
 * 앱 토큰으로 Pierre 의 면·글꼴·안쪽 여백을 맞춘다. 컴포넌트가 Shadow DOM 이고 `--diffs-bg` 를 안에서 다시 계산하므로,
 * 바깥 CSS 변수로는 덮어쓸 수 없어 라이브러리의 `unsafeCSS`(Shadow 안에 주입)를 쓴다. 색은 앱 토큰 변수만 참조한다.
 */
const UNSAFE_CSS = `
  pre { --diffs-bg: var(--color-surface-raised); --diffs-font-size: 14px; --diffs-line-height: 1.6; }
  code { padding-block: 16px; }
  [data-disable-line-numbers] [data-line] { padding-inline: 20px; }
`

/**
 * [후보] 답변 속 코드 블록을 Pierre(`@pierre/diffs`) 로 그린다. Storybook 합의 전이라 MarkdownView 에는 연결하지 않았다.
 * - plain: 헤더·줄 번호 없음(가장 가볍다) · header: 언어 이름 헤더 + 줄 번호 · wrap: 줄 번호 없이 긴 줄을 줄바꿈
 */
export function PierreCodeBlock({ code, lang = 'text', variant = 'plain' }: { code: string; lang?: string; variant?: PierreCodeVariant }) {
  const ext = EXT[lang.toLowerCase()] ?? 'txt'
  return (
    <div className="my-4 overflow-hidden rounded-sm border border-line">
      <File
        file={{ name: `snippet.${ext}`, contents: code.replace(/\n$/, '') }}
        options={{
          theme: 'pierre-dark',
          themeType: 'dark',
          disableFileHeader: variant !== 'header',
          disableLineNumbers: variant !== 'header',
          overflow: variant === 'wrap' ? 'wrap' : 'scroll',
          unsafeCSS: UNSAFE_CSS,
        }}
        {...(variant === 'header' ? { renderCustomHeader: () => <div className="border-b border-line bg-surface px-3 py-1.5 text-xs text-fg-muted">{lang}</div> } : {})}
      />
    </div>
  )
}
