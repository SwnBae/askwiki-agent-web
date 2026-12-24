import type { Preview } from '@storybook/react-vite'
// 글꼴은 .storybook/preview-head.html 의 Google Fonts 링크로 불러온다(앱은 @fontsource 번들, 같은 글꼴).
// 정적 빌드에 글꼴 조각 수백 개가 들어가 링크로 올리기 어려워서 스토리북에서만 이렇게 한다.
import '../src/index.css'

// 앱은 다크 단일 테마다 — 스토리도 같은 바탕에서 본다
const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: { disabled: true },
    controls: { matchers: { color: /(background|color)$/i } },
    options: { storySort: { order: ['기준(Foundations)', '컴포넌트'] } },
  },
  decorators: [
    (Story) => (
      <div className="bg-canvas p-6 text-fg">
        <Story />
      </div>
    ),
  ],
}
export default preview
