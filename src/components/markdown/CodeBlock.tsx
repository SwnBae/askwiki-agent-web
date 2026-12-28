import { File } from '@pierre/diffs/react'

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
 * 답변·위키 본문의 코드 블록(보기 전용). Pierre(`@pierre/diffs`)가 하이라이트한다 — 헤더·줄 번호 없이 긴 줄은 줄바꿈(P3).
 * 언어는 코드 펜스의 `language-*` 에서 받고, 모르는 언어는 하이라이트 없이 그대로 보인다.
 * `MarkdownView` 가 지연 로딩한다(처음 로딩에 Pierre 를 싣지 않는다).
 */
export function CodeBlock({ code, lang = 'text' }: { code: string; lang?: string }) {
  const ext = EXT[lang.toLowerCase()] ?? 'txt'
  return (
    <div className="my-4 overflow-hidden rounded-sm border border-line">
      <File
        file={{ name: `snippet.${ext}`, contents: code.replace(/\n$/, '') }}
        options={{ theme: 'pierre-dark', themeType: 'dark', disableFileHeader: true, disableLineNumbers: true, overflow: 'wrap', unsafeCSS: UNSAFE_CSS }}
      />
    </div>
  )
}
