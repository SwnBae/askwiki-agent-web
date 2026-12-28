import '@testing-library/jest-dom/vitest'
import { server } from '@/mocks/server'

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

// Pierre(Shiki)는 jsdom 에서 돌리지 않는다 — 코드 블록은 단순한 대체물로 바꾼다(실제 렌더는 Storybook·브라우저에서 확인)
vi.mock('@/components/markdown/CodeBlock', () => ({
  CodeBlock: ({ code, lang }: { code: string; lang?: string }) => (
    <div data-testid="code-block" {...(lang ? { 'data-lang': lang } : {})}>
      <pre>{code}</pre>
    </div>
  ),
}))
