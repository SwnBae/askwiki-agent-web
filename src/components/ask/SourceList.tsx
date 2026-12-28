import type { ChatSource } from '@/types'

/** 답변에 쓴 글 목록. 받은 `number` 를 그대로 보이고, 없으면 영역 자체를 그리지 않는다 */
export function SourceList({ sources }: { sources: ChatSource[] }) {
  if (sources.length === 0) return null
  return (
    <section aria-labelledby="ask-sources-title" className="mt-6 border-t border-line pt-4">
      <h3 id="ask-sources-title" className="m-0 mb-2 text-sm font-medium text-fg-muted">
        출처
      </h3>
      <ul className="m-0 flex list-none flex-col gap-1 p-0">
        {sources.map((s) => (
          <li key={s.number}>
            <a
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-10 items-center gap-3 rounded-sm px-2 text-base text-fg-soft no-underline transition-colors hover:bg-surface-hover hover:text-fg"
            >
              <span className="min-w-8 flex-none text-sm text-accent">[{s.number}]</span>
              <span className="min-w-0 flex-1 truncate">{s.title}</span>
              <span aria-hidden="true" className="flex-none text-fg-muted">
                ↗
              </span>
              <span className="sr-only">(새 탭에서 열림)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
