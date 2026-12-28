# askwiki-agent-web — 공용 에이전트 지시(원본)

이 파일이 Claude Code·Codex·Gemini 가 함께 따르는 규칙의 원본이다. `CLAUDE.md`·`GEMINI.md` 는 이 파일을 import 한다.

## ⛔ 규칙 — 먼저 읽는다
- 스택은 **Vite + React + TypeScript (SPA)** 다. Vue 는 쓰지 않는다. 규약은 `.claude/skills/conventions/SKILL.md` 가 원본이다
- API 명세·화면 목업은 사용자가 전달한다. 받기 전에 엔드포인트·필드·화면을 추측해서 만들지 않는다
- 색·spacing·radius 는 토큰으로만 쓴다(하드코딩 금지). 디자인 기준은 루트 `DESIGN.md`(SSOT)이고 `.claude/design-tokens.md`·`src/index.css` 는 그에 맞춘다. 컴포넌트는 Storybook 합의 뒤에 화면에 적용한다
- 서버 호출은 `src/lib/apiClient.ts` 만 거친다. 날것 `fetch` 금지
- 서버 데이터는 TanStack Query. Zustand 에 서버 데이터를 넣지 않는다

## 요청별 진입
- 기능 추가: `types/` → `api/` → `queries/` → `pages/`·`components/` → `routes/`
- 커밋 전 게이트: `npm run typecheck` (훅이 강제한다)

<!-- harness-core:routing v2 -->

## 요청 라우팅 · 세션 위생 · 문서 규약 → 스킬 `harness-routing`

코드를 바꾸는 요청(구현·개선·버그·새 기능·화면 변경)은 **손대기 전에** 스킬 `harness-routing` 을 연다 — 분류표와 스폰 기준이 거기 있다.
(Claude Code: 플러그인 스킬 · Codex·Gemini: 전역 스킬 링크 `harness-routing`, 없으면 프로젝트 `.agents/skills/harness-routing/SKILL.md`)

- 지시형(해법이 이미 정해진 요청 — 색·문구·위치·필드 하나)은 스킬을 열지 않고 바로 고친다. 에이전트를 띄우지 않는다
- 세션 위생(체크포인트)·문서 규약(resume 네 층·60줄, 제목에 날짜 없음)은 훅이 잰다 — 상세는 같은 스킬
