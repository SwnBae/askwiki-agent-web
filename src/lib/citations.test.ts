import type { ChatSource } from '@/types'
import { linkCitations } from './citations'

const src = (number: number): ChatSource => ({ number, title: `글${number}`, link: `http://localhost:5173/articles/${number}` })
const link = (n: number) => `[\\[${n}\\]](<http://localhost:5173/articles/${n}>)`

describe('linkCitations', () => {
  it('[2] 를 number 가 2인 출처로 잇는다(1부터 이어지지 않아도)', () => {
    expect(linkCitations('답입니다 [2].', [src(2)])).toBe(`답입니다 ${link(2)}.`)
  })

  it('[1][2] 와 [1, 2] 두 모양을 모두 잇는다', () => {
    expect(linkCitations('a [1][2] b', [src(1), src(2)])).toBe(`a ${link(1)}${link(2)} b`)
    expect(linkCitations('a [1, 2] b', [src(1), src(2)])).toBe(`a ${link(1)} ${link(2)} b`)
    expect(linkCitations('a [1,3]', [src(1), src(3)])).toBe(`a ${link(1)} ${link(3)}`)
  })

  it('sources 에 없는 번호는 링크로 만들지 않고 글자 그대로 둔다', () => {
    expect(linkCitations('x [9]', [src(2)])).toBe('x \\[9\\]')
    expect(linkCitations('x [2, 9]', [src(2)])).toBe(`x ${link(2)} \\[9\\]`)
  })

  it('sources 가 비면 아무것도 바꾸지 않는다', () => {
    expect(linkCitations('x [1] `a[1]`', [])).toBe('x [1] `a[1]`')
  })

  it('인라인 코드 안은 바꾸지 않는다', () => {
    expect(linkCitations('쓰기 `arr[1]` 와 [1]', [src(1)])).toBe(`쓰기 \`arr[1]\` 와 ${link(1)}`)
    expect(linkCitations('``a[1]`` [1]', [src(1)])).toBe(`\`\`a[1]\`\` ${link(1)}`)
  })

  it('코드 블록(펜스·틸드·들여쓰기) 안은 바꾸지 않는다', () => {
    const a = 'before [1]\n```js\nconst x = arr[1]\n```\nafter [1]'
    expect(linkCitations(a, [src(1)])).toBe(`before ${link(1)}\n\`\`\`js\nconst x = arr[1]\n\`\`\`\nafter ${link(1)}`)
    const b = '~~~\narr[1]\n~~~\n[1]'
    expect(linkCitations(b, [src(1)])).toBe(`~~~\narr[1]\n~~~\n${link(1)}`)
    const c = '문장\n\n    arr[1]\n\n[1]'
    expect(linkCitations(c, [src(1)])).toBe(`문장\n\n    arr[1]\n\n${link(1)}`)
  })

  it('닫히지 않은 펜스는 끝까지 코드로 본다', () => {
    expect(linkCitations('```\narr[1]\n[1]', [src(1)])).toBe('```\narr[1]\n[1]')
  })

  it('이미 링크인 [2](url)·[2]: url 은 건드리지 않는다', () => {
    expect(linkCitations('[1](http://a) [1]: http://a', [src(1)])).toBe('[1](http://a) [1]: http://a')
  })

  it('[5]: 제목 처럼 출처 목록 모양의 콜론 앞 번호도 잇는다', () => {
    expect(linkCitations('[2]: 행 잠금 정리', [src(2)])).toBe(`${link(2)}: 행 잠금 정리`)
    expect(linkCitations('- [2]: 행 잠금 정리\n- [3] : 격리 수준', [src(2), src(3)])).toBe(`- ${link(2)}: 행 잠금 정리\n- ${link(3)} : 격리 수준`)
    expect(linkCitations('**[2]**: 제목', [src(2)])).toBe(`**${link(2)}**: 제목`)
  })

  it('링크 정의 [2]: https://… · <…> · /경로 는 건드리지 않는다', () => {
    expect(linkCitations('[2]: https://a.com', [src(2)])).toBe('[2]: https://a.com')
    expect(linkCitations('[2]: <https://a.com>', [src(2)])).toBe('[2]: <https://a.com>')
    expect(linkCitations('[2]: /articles/2', [src(2)])).toBe('[2]: /articles/2')
  })

  it('http(s) 가 아닌 링크는 연결하지 않는다', () => {
    expect(linkCitations('x [1]', [{ number: 1, title: 't', link: 'javascript:alert(1)' }])).toBe('x \\[1\\]')
  })

  it('hrefOf 로 링크 대상을 바꿀 수 있다', () => {
    expect(linkCitations('x [1]', [{ number: 1, title: 't', link: 'http://a' }], () => 'http://b/c')).toBe('x [\\[1\\]](<http://b/c>)')
  })
})
