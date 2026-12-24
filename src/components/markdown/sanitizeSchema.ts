import { defaultSchema } from 'rehype-sanitize'
import type { Options } from 'rehype-sanitize'

const HEADINGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']

/**
 * 기본 스키마 확장.
 * - 헤딩 id 허용 + clobber 접두어(`user-content-`) 제거: 목차 앵커(#slug)가 깨지지 않게.
 *   id 는 헤딩에서만 허용한다(다른 요소의 id 는 계속 제거).
 * - 코드 className 은 language-* / hljs-* 만 허용
 * - raw HTML(script·iframe·on* 속성 등)은 기본 스키마 tagNames 밖이라 제거된다
 */
export const markdownSchema: Options = {
  ...defaultSchema,
  clobber: (defaultSchema.clobber ?? []).filter((a) => a !== 'id'),
  attributes: {
    ...defaultSchema.attributes,
    ...Object.fromEntries(
      HEADINGS.map((h) => [h, [...(defaultSchema.attributes?.[h] ?? []), 'id']]),
    ),
    code: [['className', /^language-./, /^hljs(-.+)?$/]],
    span: [['className', /^hljs(-.+)?$/]],
  },
}
