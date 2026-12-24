import { createFileRoute } from '@tanstack/react-router'

// 화면 배치가 정해지기 전의 빈 자리 — Storybook 후보 합의 뒤에 교체한다
export const Route = createFileRoute('/')({ component: () => null })
