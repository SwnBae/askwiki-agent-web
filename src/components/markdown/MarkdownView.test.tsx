import { render, screen } from '@testing-library/react'
import { MarkdownView } from './MarkdownView'

function html(source: string) {
  const { container } = render(<MarkdownView source={source} />)
  return container
}

describe('MarkdownView 렌더링', () => {
  it('빈 문자열도 안전하다', () => {
    const c = html('')
    expect(c.querySelector('article')).toBeEmptyDOMElement()
  })

  it('헤딩에 slug id 가 붙는다(접두어 없음)', () => {
    html('## 상황\n\n### 겪은 증상')
    expect(screen.getByRole('heading', { level: 2, name: '상황' })).toHaveAttribute('id', '상황')
    expect(screen.getByRole('heading', { level: 3 })).toHaveAttribute('id', '겪은-증상')
  })

  it('목록·표(GFM)를 렌더한다', () => {
    html('- 하나\n- 둘\n\n| a | b |\n|---|---|\n| 1 | 2 |')
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getAllByRole('columnheader')).toHaveLength(2)
  })

  it('코드 블록은 언어와 원문을 CodeBlock(Pierre)에 넘기고, 받는 동안은 평범한 pre 로 보인다', async () => {
    const c = html('```ts\nconst a = 1\n```')
    expect(c.querySelector('pre code')?.textContent).toBe('const a = 1\n') // 지연 로딩 전
    const block = await screen.findByTestId('code-block')
    expect(block).toHaveAttribute('data-lang', 'ts')
    expect(block).toHaveTextContent('const a = 1')
  })

  it('언어 표시가 없는 코드 블록은 lang 없이 넘긴다', async () => {
    html('```\n$ run\narr[1]\n```')
    const block = await screen.findByTestId('code-block')
    expect(block).not.toHaveAttribute('data-lang')
    expect(block).toHaveTextContent('arr[1]')
  })

  it('인라인 코드는 CodeBlock 을 쓰지 않는다', () => {
    html('문장 `a[1]` 입니다')
    expect(screen.queryByTestId('code-block')).not.toBeInTheDocument()
    expect(screen.getByText('a[1]').tagName).toBe('CODE')
  })

  it('외부 링크는 새 탭 + noopener noreferrer, 내부 앵커는 그대로', () => {
    html('[밖](https://example.com) [안](#상황)')
    const out = screen.getByRole('link', { name: '밖' })
    expect(out).toHaveAttribute('target', '_blank')
    expect(out).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.getByRole('link', { name: '안' })).not.toHaveAttribute('target')
  })
})

describe('MarkdownView 목차', () => {
  const doc = '# 제목\n\n## 상황\n\n### 증상\n\n## 해결\n\n본문'

  it('showToc 면 h2·h3 링크가 만들어지고 h1 은 빠진다', () => {
    render(<MarkdownView source={doc} showToc />)
    const nav = screen.getByRole('navigation', { name: '목차' })
    const links = Array.from(nav.querySelectorAll('a'))
    expect(links.map((a) => a.textContent)).toEqual(['상황', '증상', '해결'])
    expect(links[0]).toHaveAttribute('href', '#상황')
    // 링크 대상 id 가 실제 본문에 있다
    for (const a of links) {
      expect(document.getElementById(a.getAttribute('href')!.slice(1))).not.toBeNull()
    }
  })

  it('showToc 가 없으면 목차가 없다', () => {
    render(<MarkdownView source={doc} />)
    expect(screen.queryByRole('navigation', { name: '목차' })).toBeNull()
  })

  it('헤딩이 없으면 목차를 그리지 않는다', () => {
    render(<MarkdownView source="그냥 문단" showToc />)
    expect(screen.queryByRole('navigation', { name: '목차' })).toBeNull()
  })
})

describe('MarkdownView XSS 방어', () => {
  it('<script> 는 렌더·실행되지 않는다', () => {
    const c = html('안녕\n\n<script>window.__x = 1</script>')
    expect(c.querySelector('script')).toBeNull()
    expect((window as unknown as { __x?: number }).__x).toBeUndefined()
  })

  it('<img onerror> raw HTML 은 렌더되지 않는다', () => {
    const c = html('<img src=x onerror="window.__y=1">')
    expect(c.querySelector('img')).toBeNull()
    expect(c.innerHTML).not.toContain('onerror')
  })

  it('마크다운 이미지 문법의 onerror 류 속성도 없다', () => {
    const c = html('![a](x.png "t")')
    const img = c.querySelector('img')
    expect(img?.getAttributeNames().some((n) => n.startsWith('on'))).toBeFalsy()
  })

  it('javascript: 링크의 href 가 제거된다', () => {
    const c = html('[클릭](javascript:alert(1))')
    const a = c.querySelector('a')
    expect(a?.getAttribute('href') ?? '').not.toMatch(/javascript:/i)
  })

  it('대소문자·공백 변형 javascript: 도 막는다', () => {
    const c = html('[클릭](JaVaScRiPt:alert(1)) <a href="  javascript:alert(2)">raw</a>')
    for (const a of c.querySelectorAll('a')) {
      expect(a.getAttribute('href') ?? '').not.toMatch(/javascript:/i)
    }
  })

  it('data: 링크 href 도 제거된다', () => {
    const c = html('[x](data:text/html;base64,PHNjcmlwdD4=)')
    expect(c.querySelector('a')?.getAttribute('href') ?? '').not.toMatch(/^data:/i)
  })

  it('<iframe> 은 렌더되지 않는다', () => {
    const c = html('<iframe src="https://evil.example"></iframe>')
    expect(c.querySelector('iframe')).toBeNull()
  })

  it('raw HTML(style·onclick 속성 div·form·object)이 요소로 렌더되지 않는다', () => {
    const c = html(
      '<div onclick="alert(1)" style="position:fixed">x</div>\n\n<form action="/x"><input></form>\n\n<object data="x"></object>',
    )
    expect(c.querySelector('div[onclick]')).toBeNull()
    expect(c.querySelector('form, input, object, style')).toBeNull()
  })

  it('헤딩 외 요소에는 id 가 남지 않는다(앵커 하이재킹 방지)', () => {
    const c = html('<p id="top">x</p>')
    expect(c.querySelector('#top')).toBeNull()
  })

  it('코드 블록 안의 <script> 는 텍스트로만 보인다', () => {
    const c = html('```html\n<script>alert(1)</script>\n```')
    expect(c.querySelector('script')).toBeNull()
    expect(c.querySelector('pre')?.textContent).toContain('<script>alert(1)</script>')
  })
})
