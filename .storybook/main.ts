import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  viteFinal: async (config) => {
    // 라우트 파일을 만드는 TanStack Router 플러그인은 스토리에 필요 없다
    const drop = (p: unknown): boolean =>
      Array.isArray(p) ? p.some(drop) : typeof p === 'object' && p !== null && String((p as { name?: string }).name).includes('tanstack')
    config.plugins = (config.plugins ?? []).filter((p) => !drop(p))
    return config
  },
}
export default config
