import { MarkdownView } from '@/components/markdown/MarkdownView'
import { linkCitations } from '@/lib/citations'
import type { ChatAnswer } from '@/types'
import { SourceList } from './SourceList'

/** 답변(마크다운) + 출처. 답변 속 `[2]` 는 같은 번호의 출처 링크(새 탭)로 이어진다 */
export function AnswerView({ answer, sources }: ChatAnswer) {
  return (
    <div>
      <MarkdownView source={linkCitations(answer, sources)} />
      <SourceList sources={sources} />
    </div>
  )
}
