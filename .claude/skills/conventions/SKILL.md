---
name: conventions
description: askwiki-agent-web(Vite+React SPA) 프로젝트 개발 규칙. 화면·기능·API 연동 코드를 작성하거나 검토할 때 사용한다. 레이어 규칙, 명명, 검증 명령, 태스크 태그를 정의한다.
---

# askwiki-agent-web Conventions

> 출처: `stack-ts-vite-react` 스킬을 뼈대로, **실제 저장소 설정**에서 값을 채웠다. 실제와 스킬셋이 다르면 실제가 이긴다.
> 상태: askwiki-client 에서 공통 뼈대만 복사해 시작(로그인·위키 화면 제외). 에이전트 API 는 `POST /api/chat` 하나다.

## 스택 (실제)
- Vite 8 · React 19 · TypeScript 7(`erasableSyntaxOnly`, `verbatimModuleSyntax`)
- 라우팅 TanStack Router(파일 기반, `autoCodeSplitting`) · 서버상태 TanStack Query · 클라 상태 Zustand
- 스타일 Tailwind v4(`@tailwindcss/vite`) · 테스트 Vitest + Testing Library(jsdom)
- shadcn/ui 도입(2026-11-27 사용자 결정으로 이전 "미도입"을 **철회**): 기준은 루트 `DESIGN.md`(SSOT). 컴포넌트는 shadcn 으로 만들고 **Storybook 에서 합의한 뒤에만** 화면에 적용한다. 합의 전에는 기존 `src/components/ui/` 를 유지한다. Radix 동작(다이얼로그·팝오버·탭)은 그대로 둔다
- 디자인 기준 흐름: `DESIGN.md` 정의 → shadcn 컴포넌트 → Storybook(`npm run storybook` · 정적 빌드 `npm run build-storybook`) 검수·합의 → 화면 적용. 값을 바꾸면 `DESIGN.md` → `src/index.css` `@theme` → Storybook 순서로 맞춘다
- 별칭 `@` = `src`

## 확정된 결정
- API 연동: **MSW 목 우선**(`VITE_USE_MOCK=true`, dev 전용). 에이전트 서버(`askwiki-agent`, 포트 8081)는 `/api/chat` 이 구현되기 전이다. 경로·필드는 `api/`·`types/` 한 곳에 격리한다
- 인증 없음: 이 앱에는 로그인·토큰·세션이 없다. `apiClient` 는 Authorization 을 붙이지 않는다(로그인 코드를 다시 들이지 않는다)
- 개발 프록시: `/api/chat` → `VITE_AGENT_PROXY_TARGET`(기본 8081). 배포 환경의 라우팅은 미정
- 폰트: `@fontsource` 로 번들 포함(CDN 금지) · 반응형: 데스크톱 우선 + 최소 반응형
- 마크다운: `react-markdown` + `remark-gfm` + `rehype-sanitize`(`MarkdownView`). raw HTML 을 직접 넣지 않는다
- 응답 envelope `{success,data|error{code,message}}` 는 `apiClient` 가 풀고, 실패는 `ApiError.code` 로 분기한다
- 질문하기는 `useMutation`, 자동 재시도 없음. 짧은 시간 제한을 걸지 않는다(답이 20~30초 이상 걸린다)

## 폴더 구조
```
src/
├── routes/       # TanStack Router 파일 라우트. routeTree.gen.ts 는 자동생성(수정 금지, 커밋함)
├── pages/        # 페이지 — Query 훅만 사용, fetch·로딩플래그 직접 X
├── components/   # 재사용 컴포넌트
├── api/          # 순수 호출 — apiClient 만 사용
├── queries/      # TanStack Query 훅
├── stores/       # Zustand — 클라 UI 전역 상태만(토스트)
├── lib/          # apiClient, queryClient, utils
├── types/        # 타입
└── test/         # vitest setup
```

## 레이어 규칙 (단방향)
`types → api(apiClient) → queries → pages/components`, `stores` 는 모달·필터·토큰 등 클라 UI 전역만.
- 서버 데이터는 `queries/`. Zustand·`useEffect` 수동 페칭 금지
- API 함수는 순수 호출. 날것 `fetch` 금지(`lib/apiClient.ts`)
- 에러는 `ApiError`(status 포함)로 통일

## 명명
| 대상 | 규칙 | 예 |
|---|---|---|
| 컴포넌트/페이지 | PascalCase | `UserCard.tsx`, `HomePage.tsx` |
| Query 훅 | `useXxx` | `useUserList.ts` |
| 스토어 | `useXxxStore` | `useToastStore.ts` |
| API 함수 | camelCase | `fetchUserList` |
| 테스트 | 대상 옆 `*.test.tsx` | `HomePage.test.tsx` |

## 태스크 태그
`[Type]` `[API]` `[Query]` `[Store]` `[Page]` `[Component]` `[Route]` + 프로젝트 고유 `[Setup]`(도구·설정·목·폰트 등 화면 밖 작업)

## 새 기능 추가 순서
`types/` → `api/` → `queries/` → `pages/`·`components/` → `routes/`

## 검증
1. `npm run typecheck` — 커밋 게이트(1차)
2. `npm test` — Vitest
3. `npm run build` — `tsc -b && vite build`
4. 라우팅·플러그인을 건드렸으면 `npm run dev` 기동을 1회 확인(빌드만으로 못 잡는 함정)

## 겪은 함정
- `routeTree.gen.ts` 는 dev/build 가 생성한다. 없으면 `tsc` 가 실패한다 → 라우트 추가 후 dev 또는 build 를 한 번 돌린다
- Tailwind v4: `max-w-3xl`·arbitrary `fr` 그리드가 안 먹히면 `max-w-[768px]`·flex 로 우회
- MSW **v3**: 미처리 요청 옵션은 `onUnhandledRequest` 가 아니라 **`onUnhandledFrame`**(`worker.start`·`server.listen` 공통). 브라우저 MSW 는 HttpOnly 쿠키를 못 심으므로 목은 `sessionStorage` 표지로 RT 를 흉내 낸다
- 목 실행: `VITE_USE_MOCK=true npm run dev`(`/api/chat` 목: 질문에 `여러출처`·`없는내용`·`짝없음`·`연결오류` 등을 넣으면 상황이 바뀐다). 테스트는 `src/test/setup.ts` 가 `msw/node` 서버를 띄우고 미처리 요청을 에러로 만든다
- TypeScript 7: `baseUrl` 금지(`paths` 만), 생성자 파라미터 프로퍼티 금지
