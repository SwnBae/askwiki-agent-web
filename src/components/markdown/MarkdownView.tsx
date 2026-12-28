import { Children, isValidElement, lazy, Suspense } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import Markdown from 'react-markdown'
import rehypeSanitize from 'rehype-sanitize'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { rehypeCollectHeadings } from './extractHeadings'
import type { TocHeading } from './extractHeadings'
import { markdownSchema } from './sanitizeSchema'
import './markdown.css'

const EXTERNAL = /^https?:\/\//i

function MdLink({ node: _node, href, children, ...rest }: ComponentProps<'a'> & { node?: unknown }) {
  const external = typeof href === 'string' && EXTERNAL.test(href)
  return (
    <a
      href={href}
      {...rest}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

function MdTable({ node: _node, children, ...rest }: ComponentProps<'table'> & { node?: unknown }) {
  return (
    <div className="md-table-wrap">
      <table {...rest}>{children}</table>
    </div>
  )
}

// Pierre(Shiki)는 무거우므로 코드 블록이 처음 나올 때만 받는다
const CodeBlock = lazy(() => import('./CodeBlock').then((m) => ({ default: m.CodeBlock })))

function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((c) => (typeof c === 'string' || typeof c === 'number' ? String(c) : isValidElement(c) ? textOf((c.props as { children?: ReactNode }).children) : ''))
    .join('')
}

/** ``` 코드 블록. 받는 동안·알 수 없는 구조일 때는 평범한 pre 로 보인다 */
function MdPre({ node: _node, children, ...rest }: ComponentProps<'pre'> & { node?: unknown }) {
  const child = Children.toArray(children)[0]
  if (!isValidElement(child)) return <pre {...rest}>{children}</pre>
  const { className, children: inner } = child.props as { className?: string; children?: ReactNode }
  const code = textOf(inner)
  const lang = /(?:^|\s)language-(\S+)/.exec(className ?? '')?.[1]
  return (
    <Suspense fallback={<pre {...rest}><code>{code}</code></pre>}>
      <CodeBlock code={code} {...(lang ? { lang } : {})} />
    </Suspense>
  )
}

export type MarkdownViewProps = {
  source: string
  /** true 면 h2·h3 목차를 넓은 화면에서 옆에 sticky 로 보인다 */
  showToc?: boolean
}

/** 마크다운 원문 렌더러. raw HTML 은 렌더하지 않고, 결과는 sanitize 한다. */
export function MarkdownView({ source, showToc = false }: MarkdownViewProps) {
  const headings: TocHeading[] = []
  // Markdown 은 훅 없는 동기 컴포넌트다 — 직접 호출해야 렌더 중에 헤딩이 모여 목차를 같이 그릴 수 있다.
  const content = Markdown({
    children: source,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypeSanitize, markdownSchema],
      rehypeCollectHeadings(headings),
    ],
    components: { a: MdLink, table: MdTable, pre: MdPre },
  })

  return (
    // 목차는 본문 열(720px) 바깥 오른쪽 자리(190px)에 둔다 — 페이지가 그 자리를 비워 둔다
    <div className="relative">
      <article className="md-body min-w-0">{content}</article>
      {showToc && headings.length > 0 ? (
        <div className="absolute left-full top-0 ml-8 hidden h-full w-[190px] min-[1000px]:block">
        <nav aria-label="목차" className="sticky top-6 flex flex-col">
          {headings.map((h) => (
            <a
              key={h.id}
              href={`#${h.id}`}
              className={`md-toc ${h.level === 3 ? 'md-toc-sub' : ''}`}
            >
              {h.text}
            </a>
          ))}
        </nav>
        </div>
      ) : null}
    </div>
  )
}
