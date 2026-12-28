import type { Element, Nodes, Root } from 'hast'

export interface TocHeading {
  id: string
  text: string
  /** 2 또는 3 */
  level: 2 | 3
}

function textOf(node: Nodes): string {
  if (node.type === 'text') return node.value
  if ('children' in node) return node.children.map(textOf).join('')
  return ''
}

/**
 * hast 에서 h2·h3 헤딩을 모은다(id 가 있는 것만). rehype-slug 이후에 실행해야 한다.
 * 결과는 `sink` 에 쌓는다 — react-markdown 의 동기 렌더 중에 채워진다.
 */
export function rehypeCollectHeadings(sink: TocHeading[]) {
  return () => (tree: Root) => {
    sink.length = 0
    const walk = (node: Nodes) => {
      if (node.type === 'element') {
        const el: Element = node
        if (el.tagName === 'h2' || el.tagName === 'h3') {
          const id = el.properties?.id
          const text = textOf(el).trim()
          if (typeof id === 'string' && id && text) {
            sink.push({ id, text, level: el.tagName === 'h2' ? 2 : 3 })
          }
        }
      }
      if ('children' in node) node.children.forEach(walk)
    }
    walk(tree)
  }
}
