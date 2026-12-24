import type { ComponentProps } from 'react'
import Markdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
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
      [rehypeHighlight, { detect: false }],
    ],
    components: { a: MdLink, table: MdTable },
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
