# Design Tokens — AskWiki 실값

> **상태:** 현행(2026-11-26) · 플러그인 기본값(무채색 라이트)을 목업 다크 토큰으로 대체 · SSOT = `src/index.css` `@theme` · 추출 근거 = `.tasks/design/mockup-screens.md`

화면은 하드코딩 대신 아래 유틸리티 이름만 쓴다(`bg-canvas`, `text-fg-muted`, `border-line`, `rounded-md` 등).

| 토큰 | 값 | 용도 |
|---|---|---|
| `canvas` | `#19191b` | 페이지 배경 · 입력칸 배경 |
| `surface` / `surface-raised` / `surface-hover` | `#222225` / `#242427` / `#2c2c31` | 카드 · 떠 있는 면 · hover |
| `line` / `line-strong` | `#3a3a40` / `#4a4a51` | 구분선 · 컨트롤 테두리 |
| `fg` / `fg-soft` / `fg-muted` | `#ededee` / `#c8c8cc` / `#a2a2a8` | 본문 · 보조 · 약한 글자 |
| `accent` / `accent-soft` / `accent-line` | `#b4e45a` / `#2c3322` / `#66783f` | 선택·강조 · 선택 배경 · 선택 테두리 |
| `brand-fg` | `#a8d5b3` | 주 버튼 글자 |
| `danger` | `#ffb4ab` | 위험 버튼 배경 |
| `focus` | `#ffffff` | 포커스 링(3px, offset 2px) |
| `avatar-1`~`6` | `#6b7688 #aac8bd #bab4d4 #d6c0a6 #d3b2bf #a8c6fa` | 이름별 아바타 색 |
| radius | `sm 8 · md 10 · lg 14 · xl 16` · 원형 `rounded-full` | |
| font | `font-sans` Noto Sans KR · `font-logo` Outfit 600 | 번들 포함 |
| text | `xs 12 · sm 13 · base 14 · md 15 · lg 16 · xl 18 · 2xl 22 · hero 40` | |

⚠️ Tailwind 기본 `rounded-sm/md/lg/xl` 과 `text-xs~2xl` 값을 위 값으로 **덮어썼다**. 다른 라이브러리 예제를 붙일 때 크기가 달라질 수 있다.
