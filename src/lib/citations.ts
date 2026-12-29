import type { ChatSource } from '@/types'

// `[2](url)` 와 링크 정의 `[2]: https://…`·`[2]: <…>`·`[2]: /경로` 는 건드리지 않는다.
// `[5]: 제목` 처럼 출처 목록 모양의 `:` 는 링크로 바꾼다
const GROUP = /\[(\d+(?:\s*,\s*\d+)*)\](?!\(|:[ \t]*(?:<|https?:\/\/|\/|#))/g
const FENCE = /^ {0,3}(`{3,}|~{3,})/
const INDENTED = /^(?: {4}|\t)/
const INLINE_CODE = /(`+)(?:(?!\1)[\s\S])+?\1/g

function isHttp(link: string) {
  return /^https?:\/\//i.test(link)
}

/** 코드가 아닌 글 한 조각 안의 인용 `[2]`·`[1][2]`·`[1, 2]` 를 출처 링크로 바꾼다 */
function linkText(text: string, byNumber: Map<number, ChatSource>, hrefOf: (s: ChatSource) => string) {
  return text.replace(GROUP, (_m, group: string) => {
    const nums = group.split(',').map((n) => Number(n.trim()))
    const parts = nums.map((n) => {
      const src = byNumber.get(n)
      // 짝이 없는 번호는 링크로 만들지 않고 글자 그대로(마크다운 링크로 읽히지 않게 대괄호를 이스케이프)
      return src ? `[\\[${n}\\]](<${hrefOf(src)}>)` : `\\[${n}\\]`
    })
    return parts.join(' ')
  })
}

/**
 * 답변 속 인용 번호를 `sources` 의 같은 `number` 와 연결한 마크다운을 돌려준다.
 * - 번호는 받은 그대로 쓴다(1부터 다시 매기지 않는다)
 * - `sources` 에 없는 번호는 글자 그대로 둔다
 * - 코드 블록(``` · ~~~ · 들여쓰기)과 인라인 코드 안은 바꾸지 않는다
 * - `[2](url)`·`[2]: https://…` 처럼 이미 링크(정의)인 것은 건드리지 않는다
 * `hrefOf` 로 링크 대상을 바꿀 수 있다(기본: 출처의 `link`). http(s) 가 아닌 링크는 연결하지 않는다.
 */
export function linkCitations(answer: string, sources: ChatSource[], hrefOf: (s: ChatSource) => string = (s) => s.link): string {
  const byNumber = new Map<number, ChatSource>()
  for (const s of sources) if (isHttp(hrefOf(s)) && !byNumber.has(s.number)) byNumber.set(s.number, s)
  if (byNumber.size === 0 && sources.length === 0) return answer

  let fence: string | null = null
  let prevBlankOrCode = true
  const out = answer.split('\n').map((line) => {
    if (fence) {
      const m = FENCE.exec(line)
      if (m && m[1][0] === fence[0] && m[1].length >= fence.length && line.trim() === m[1]) fence = null
      return line
    }
    const open = FENCE.exec(line)
    if (open) {
      fence = open[1]
      prevBlankOrCode = true
      return line
    }
    const blank = line.trim() === ''
    if (INDENTED.test(line) && prevBlankOrCode && !blank) return line
    prevBlankOrCode = blank
    // 인라인 코드를 빼고 나머지 조각만 바꾼다
    let result = ''
    let last = 0
    for (const m of line.matchAll(INLINE_CODE)) {
      result += linkText(line.slice(last, m.index), byNumber, hrefOf) + m[0]
      last = m.index + m[0].length
    }
    return result + linkText(line.slice(last), byNumber, hrefOf)
  })
  return out.join('\n')
}
