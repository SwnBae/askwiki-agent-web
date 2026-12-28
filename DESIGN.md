---
version: alpha
name: AskWiki
description: "AskWiki 디자인 기준 문서(SSOT). 다크 단일 테마의 위키 도구. 면의 단계(canvas → surface → surface-raised → surface-hover)와 1px 선으로 깊이를 만들고 그림자는 쓰지 않는다. 강조는 연두(accent) 하나, 위험·정보·성공·경고는 의미 색으로만 쓴다. 컨트롤은 터치를 기준으로 크게(버튼 44 · 필드 40 · 칩 32). 참고: Linear(면 단계·선·절제된 강조), Raycast(조밀한 컴포넌트·상태 정의)의 형식과 원칙을 가져오고 값은 우리 목업을 따른다."

colors:
  # --- 면 (낮은 단계 → 높은 단계)
  canvas: "#19191b"
  surface: "#222225"
  surface-raised: "#242427"
  surface-hover: "#2c2c31"
  # --- 선
  line: "#3a3a40"
  line-strong: "#4a4a51"
  line-soft: "rgba(255,255,255,0.08)"
  # --- 글자
  fg: "#ededee"
  fg-soft: "#c8c8cc"
  fg-muted: "#a2a2a8"
  fg-disabled: "#6f6f76"
  # --- 강조(연두)
  accent: "#b4e45a"
  accent-soft: "#2c3322"
  accent-line: "#66783f"
  accent-soft-hover: "#343d28"
  accent-soft-pressed: "#252b1d"
  brand-fg: "#a8d5b3"
  # --- 의미 색
  danger: "#ffb4ab"
  danger-hover: "#ffc6bf"
  danger-pressed: "#e69e95"
  danger-soft: "rgba(255,180,171,0.15)"
  info: "#57c1ff"
  info-soft: "rgba(87,193,255,0.15)"
  success: "#59d499"
  success-soft: "rgba(89,212,153,0.15)"
  warning: "#ffc533"
  warning-soft: "rgba(255,197,51,0.15)"
  focus: "#c8c8cc"
  # --- 이름별 아바타
  avatar-1: "#6b7688"
  avatar-2: "#aac8bd"
  avatar-3: "#bab4d4"
  avatar-4: "#d6c0a6"
  avatar-5: "#d3b2bf"
  avatar-6: "#a8c6fa"

typography:
  hero:
    fontFamily: Noto Sans KR
    fontSize: 40px
    fontWeight: 300
    lineHeight: 1.2
    letterSpacing: -0.02em
  logo:
    fontFamily: Outfit
    fontSize: 68px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.02em
  heading-xl:
    fontFamily: Noto Sans KR
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.3
  heading-lg:
    fontFamily: Noto Sans KR
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.4
  heading-md:
    fontFamily: Noto Sans KR
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.4
  body-lg:
    fontFamily: Noto Sans KR
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: Noto Sans KR
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Noto Sans KR
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Noto Sans KR
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: Noto Sans KR
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  button:
    fontFamily: Noto Sans KR
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.2
  label:
    fontFamily: Noto Sans KR
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4

rounded:
  xs: 4px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 16px
  full: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  section: 64px

sizes:
  touch: 44px
  field: 40px
  chip: 32px
  chip-sm: 30px
  icon: 16px
  avatar-sm: 24px
  avatar-md: 32px

components:
  button-primary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.brand-fg}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 0 20px
    height: 44px
  button-primary-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.brand-fg}"
    rounded: "{rounded.sm}"
  button-accent:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 0 20px
    height: 44px
  button-accent-hover:
    backgroundColor: "{colors.accent-soft-hover}"
    textColor: "{colors.accent}"
    rounded: "{rounded.sm}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 0 16px
    height: 44px
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.canvas}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 0 20px
    height: 44px
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.fg-muted}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 0 12px
    height: 44px
  button-text:
    backgroundColor: "transparent"
    textColor: "{colors.fg-muted}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 0 8px
    height: 40px
  button-disabled:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg-disabled}"
    rounded: "{rounded.sm}"
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.fg}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 0 12px
    height: 40px
  text-input-focused:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.fg}"
    rounded: "{rounded.md}"
  text-input-error:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.fg}"
    rounded: "{rounded.md}"
  text-area:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.fg}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.sm}"
    padding: 12px
  tag:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg-soft}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 30px
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 32px
  filter-chip-pressed:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.fg}"
    rounded: "{rounded.full}"
  badge:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.fg-muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 2px 6px
  badge-info:
    backgroundColor: "{colors.info-soft}"
    textColor: "{colors.info}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 2px 8px
  badge-success:
    backgroundColor: "{colors.success-soft}"
    textColor: "{colors.success}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 2px 8px
  badge-warning:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 2px 8px
  tab:
    backgroundColor: "transparent"
    textColor: "{colors.fg-muted}"
    typography: "{typography.body-md}"
    height: 44px
  tab-active:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    typography: "{typography.heading-md}"
  banner-info:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg-soft}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 10px 12px
  banner-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.danger}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 10px 12px
  avatar:
    backgroundColor: "{colors.avatar-1}"
    textColor: "{colors.canvas}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.full}"
    size: 32px
  list-row:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 10px 12px
  list-row-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.fg}"
    rounded: "{rounded.sm}"
  list-row-selected:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.fg}"
    rounded: "{rounded.sm}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: 14px
  popover:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.fg}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: 14px
  dialog:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.fg}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: 24px
---

## Overview

AskWiki 는 **다크 단일 테마**의 위키 도구다. 화면은 글(본문·참고문서·의견)과 관계(문서 그래프)를 읽고 쓰는 데 집중하므로, 장식 대신 **면의 단계와 1px 선**으로 위계를 만든다. Linear 와 Raycast 의 공통 원칙을 따른다 — 그림자 없이 면을 한 단계씩 밝혀 깊이를 만들고, 강조 색은 아껴 쓴다.

- 면: `canvas`(바탕·입력칸) → `surface`(카드·칩) → `surface-raised`(떠 있는 면: 팝오버·창) → `surface-hover`(올렸을 때·선택 전 hover)
- 선: `line`(구분·카드 테두리) · `line-strong`(컨트롤 테두리) · `line-soft`(이미지 위 반투명 선)
- 강조: 연두 `accent` 하나. 선택·핵심 동작·상태 표시에만 쓰고 면을 채우지 않는다(`button-accent` 도 테두리형)
- 의미 색(`danger`·`info`·`success`·`warning`)은 상태 표시에만 쓰고 장식에 쓰지 않는다
- 크기는 터치를 기준으로 한다: 버튼 44 · 필드 40 · 칩 32

### 참고 문서와 이름 대응

| 참고(Linear/Raycast) | 이 문서 · 코드 | 비고 |
|---|---|---|
| ink | `fg` | 본문·제목 |
| ink-muted / body | `fg-soft` | 보조 글자 |
| ink-subtle / mute | `fg-muted` | 약한 글자 |
| ash / ink-tertiary | `fg-disabled` | **새로 추가** |
| hairline / hairline-strong | `line` / `line-strong` | 이름 유지 |
| hairline-soft | `line-soft` | **새로 추가** |
| surface-1…4 / surface-elevated | `surface` / `surface-raised` / `surface-hover` | 3단계 + 바탕 |
| primary(강조 버튼) | `accent` + `button-accent` | Linear 는 라벤더 채움, Raycast 는 흰색 채움. 우리는 연두 **테두리형** |
| accent-blue/red/green/yellow | `info` / `danger` / `success` / `warning` | `-soft` 15% 투명 |

토큰 이름은 `src/index.css` 의 `@theme` 과 **같다**(코드가 원본, 이 문서가 기준). 새 토큰은 이 문서에서 먼저 합의한 뒤 `index.css` 에 넣는다.

## Colors

### 면
- **canvas** `#19191b`: 페이지 바탕, 입력칸 바탕. 순수한 검정(`#000`)은 쓰지 않는다.
- **surface** `#222225`: 카드, 칩, 기본 버튼 면.
- **surface-raised** `#242427`: 위에 뜨는 면(팝오버, 창, 드롭다운).
- **surface-hover** `#2c2c31`: hover·눌린 행, 한 단계 올린 면.

면은 한 단계씩만 올린다(단계를 건너뛰지 않는다).

### 선
- **line** `#3a3a40`: 카드·구분선·탭 위 기준선.
- **line-strong** `#4a4a51`: 입력칸·기본 버튼 테두리.
- **line-soft** `rgba(255,255,255,0.08)`: 반투명 면 위(그래프 위 오버레이 등)의 선. *(새 토큰)*

### 글자
- **fg** `#ededee` 본문·제목 · **fg-soft** `#c8c8cc` 보조 · **fg-muted** `#a2a2a8` 약함(메타·플레이스홀더) · **fg-disabled** `#6f6f76` 비활성 *(새 토큰)*.
- 본문 위 대비는 WCAG AA(4.5:1) 이상을 지킨다. `fg-disabled` 는 비활성에만 쓴다.

### 강조와 의미
- **accent** `#b4e45a`: 선택 테두리, 체크, 핵심 동작. **accent-soft** `#2c3322`: 선택된 면의 바탕. **accent-line** `#66783f`: 선택 면의 테두리. **brand-fg** `#a8d5b3`: 기본 버튼 글자.
- **danger** `#ffb4ab`(위험 버튼 면·오류 글자) · **info** `#57c1ff` · **success** `#59d499` · **warning** `#ffc533`. 각 `-soft` 는 15% 투명 바탕으로 배지에 쓴다. *(info·success·warning·`-soft` 는 새 토큰)*
- **focus** `#c8c8cc`: 포커스 링 2px, offset 2px. 모든 컨트롤에 같은 모양이다(흰색 3px 은 너무 쨍해서 낮췄다, 2026-11-27).

### 아바타
- `avatar-1`~`6`: 이름 해시로 정해지는 6색. 글자는 `canvas`.

## Typography

- 글꼴: 본문 **Noto Sans KR**, 로고 **Outfit 600**. 둘 다 번들에 포함한다(`@fontsource`).
- 한글 본문은 자간을 건드리지 않는다(0). 큰 제목(`hero`·`logo`)만 `-0.02em`.
- 줄 높이: 본문 1.6, 제목 1.2~1.4, 버튼·칩 1.2.

| 토큰 | 크기 | 굵기 | 줄 | 용도 |
|---|---|---|---|---|
| `hero` | 40 | 300 | 1.2 | 화면 큰 제목(글 제목) |
| `logo` | 68 | 600 | 1 | 목록 상단 로고(Outfit) |
| `heading-xl` | 22 | 700 | 1.3 | 섹션 제목 |
| `heading-lg` | 18 | 700 | 1.4 | 창 제목 |
| `heading-md` | 15 | 700 | 1.4 | 작은 제목, 활성 탭 |
| `body-lg` | 16 | 400 | 1.6 | 본문 읽기 |
| `body-md` | 15 | 400 | 1.6 | 목록 제목, 탭 |
| `body` | 14 | 400 | 1.6 | **기본** |
| `body-sm` | 13 | 400 | 1.5 | 칩, 안내, 도움말 |
| `caption` | 12 | 400 | 1.4 | 날짜, 배지, 개수 |
| `button` | 15 | 700 | 1.2 | 버튼 글자 |
| `label` | 14 | 400 | 1.4 | 입력칸 라벨 |

## Layout

- 간격은 4 단위: `xxs 2 · xs 4 · sm 8 · md 12 · lg 16 · xl 24 · xxl 32 · section 64`.
- **읽는 열은 720px**. 글 상세는 왼쪽 128px 빈 자리 + 720px 열 + 오른쪽 190px 목차 자리를 가운데 정렬하고(최대 1160px), 1000px 아래에서는 빈 자리를 접는다.
- 창(Dialog)은 폭 480px, 좌우 20px 여백, 위에서 96px. 참고 문서 창과 선택 화면은 **고정 높이**(결과·선택 영역 안에서만 스크롤)라서 상태가 바뀌어도 움직이지 않는다.
- 안쪽 여백: 카드·팝오버 14px, 창 24px, 입력칸 가로 12px.

## Elevation & Depth

그림자를 쓰지 않는다. 깊이는 면의 단계와 1px 선으로만 만든다.

| 단계 | 처리 | 용도 |
|---|---|---|
| 0 평면 | 선·그림자 없음 | 본문, 제목 |
| 1 선 | `surface` + 1px `line` | 카드, 칩 |
| 2 띄움 | `surface-raised` + 1px `line-strong` | 팝오버, 창 |
| 3 가림막 | 뒤를 `black/60` 으로 덮음 | 창 뒤 |
| 포커스 | 2px `focus` 링, offset 2px | 모든 포커스 |

## Shapes

| 토큰 | 값 | 용도 |
|---|---|---|
| `rounded-xs` | 4 | 배지, 단축키 글자 *(새 토큰)* |
| `rounded-sm` | 8 | 버튼, 배너, 목록 행, 텍스트 영역 |
| `rounded-md` | 10 | 입력칸 |
| `rounded-lg` | 14 | 카드, 팝오버, 창 |
| `rounded-xl` | 16 | 큰 패널(그래프) |
| `rounded-full` | 9999 | 칩, 태그, 아바타 |

## Components

> 모든 컴포넌트는 **기본 · hover · 눌림 · 포커스 · 비활성**을 같은 규칙으로 가진다. hover 는 면을 한 단계 올리고(`surface` → `surface-hover`), 눌림은 한 단계 내리며, 포커스는 2px `focus` 링이고, 비활성은 `opacity .5` 에 `cursor: not-allowed` 다.

### Button
- **primary**: `surface` 면 + `line-strong` 테두리 + `brand-fg` 글자, 높이 44. 화면의 보통 주 동작("작성하기", "적용", "검색").
- **accent** *(새 변형)*: **테두리형** — `accent-soft` 면 + 1px `accent-line` 테두리 + `accent` 글자. hover 는 테두리 `accent` + 면 `accent-soft-hover`, 눌림은 `accent-soft-pressed`. **한 화면에 하나**, 가장 중요한 동작에만.
- **secondary** *(새 변형)*: 투명 면 + `line-strong` 테두리 + `fg` 글자. 주 동작 옆 보조("이전").
- **danger**: `danger` 면 + `canvas` 글자. 되돌릴 수 없는 동작(삭제 확인).
- **ghost**: 투명 + `fg-muted`. **text**: 투명 + `fg-muted`, 높이 40. 낮은 비중(취소, 닫기, 더 보기).
- 아이콘만 있는 버튼은 `aria-label` 이 필수이고 터치 영역은 44px 이상이다.

### Input · TextArea
- **text-input**: `canvas` 면 + 1px `line-strong`, 높이 40, 가로 12, `rounded-md`. 포커스는 `focus` 링. **오류**는 테두리 `danger` + 아래 `danger` 글자(`aria-invalid`·`aria-describedby`). 라벨은 위에 `label`, 도움말은 아래 `body-sm` `fg-muted`.
- **select**: 네이티브 select 를 input 과 같은 면·테두리(`canvas` + `line-strong`, 높이 40)로 보여 준다. 폭은 내용에 맞춘다.
- **text-area**: 같은 면·테두리, `rounded-sm`, 안쪽 12, 크기 조절은 세로만.

### Tag · FilterChip · Badge
- **tag**: `surface` + `line` 테두리 + `fg-soft`, 높이 30, 알약. 삭제 가능 변형은 ✕ 버튼(터치 24).
- **filter-chip**: 투명 + `line-strong` 테두리, 높이 32(목록 항목 안에서는 sm: 높이 30 · 12px). 선택된 조건 칩(✕ 달린 것)도 선택 모양을 쓴다. **선택**(`aria-pressed`)은 `fg-muted` 테두리 + `surface-hover` 면(2026-11-27 결정: 후보 H).
- **badge**: 글자 옆 작은 표시(개수·상태), 높이 자동, `rounded-xs`. 기본은 `surface-raised` + `fg-muted`; 의미 변형은 `info`·`success`·`warning` 의 `-soft` 면 + 같은 색 글자 *(새 컴포넌트)*.

### Tabs
- 위에 1px `line` 기준선. 탭 글자는 `fg-muted` 15px, **활성은 `fg` + 굵게(700)**. 높이 44. 개수는 글자 뒤 숫자. 탭 아래 내용 폭은 열(720px)과 같다.

### Banner
- 줄 하나짜리 안내. **info**: `surface` + `line-strong` + `fg-soft`(`role=status`). **error**: `surface` + `danger` 테두리 + `danger` 글자(`role=alert`).

### Avatar
- 지름 24/32, 이름의 첫 글자, 색은 이름 해시 6색. 글자는 `canvas` 에 700.

### List row (선택 행)
- 참고 문서 목록, Approve 명단 같은 줄. 기본 투명 → hover `surface-hover` → 선택 `accent-soft` + `accent-line` 테두리 + 체크. 한 줄 높이 최소 48, 가로 12.

### Popover · Dialog
- **popover**: `surface-raised` + `line-strong`, `rounded-lg`, 안쪽 14. 열리면 첫 입력칸에 포커스가 가지 않아도 되고 Esc·바깥 클릭으로 닫힌다. **그림자 없음**.
- **dialog**: 같은 면, 안쪽 24, 폭 480, 제목 `heading-lg`, 아래에 버튼(취소 text + 확인 primary/danger). 뒤는 `black/60`.

### Card
- `surface` + 1px `line`, `rounded-lg`, 안쪽 14. 카드 안 카드는 쓰지 않는다.

### Document Graph
- 패널 `rounded-xl`, 전용 색(`graph-*`)은 별도 팔레트. 점·글씨·선 굵기는 배율로 바뀌지 않는다. 이 영역은 이 문서의 컴포넌트가 아니라 별도 설계(`.tasks/design/graph/`)를 따른다.

## Do's and Don'ts

### Do
- 깊이는 면의 단계와 1px 선으로 만든다. 면은 한 단계씩만 올린다.
- 색·간격·radius·글자 크기는 **토큰으로만** 쓴다(하드코딩 금지).
- 강조(`accent`)는 선택·핵심 동작·상태에만 쓴다. `button-accent` 는 한 화면에 하나.
- 모든 컨트롤에 같은 포커스 링(2px `focus`)과 같은 상태 규칙을 쓴다.
- 새 컴포넌트를 만들기 전에 기존 면·선·radius·글자 토큰으로 표현되는지 먼저 본다.

### Don't
- 그림자(`shadow-*`)를 쓰지 않는다.
- 순수 검정·순수 흰색 면을 쓰지 않는다(`focus` 링과 `on-*` 글자 제외).
- 의미 색을 장식이나 면 채움에 쓰지 않는다.
- `accent` 로 큰 면(섹션·카드 배경)을 채우지 않는다.
- 터치 높이(버튼 44·필드 40)보다 작은 단독 컨트롤을 만들지 않는다.
- 라이트 모드를 만들지 않는다.

## Responsive Behavior

| 폭 | 변화 |
|---|---|
| 1160px+ | 컨테이너 최대 1160, 읽는 열 720 |
| 1000px | 상세의 좌우 빈 자리·목차 접힘 |
| 480px | 열이 한 칸, 창은 좌우 20px 여백 |

- 터치 높이 기준을 모든 폭에서 유지한다.
- 목록·고정 높이 영역은 화면 높이에 맞춰 줄어든다(최소 120px).

## Iteration Guide

1. 컴포넌트는 **하나씩**, 이 문서의 `components:` 항목 이름으로 부른다.
2. 새 변형은 별도 항목으로 추가한다(`-hover`, `-pressed`, `-disabled`, `-selected`).
3. 값을 바꾸면 이 문서 → `src/index.css` 의 `@theme` → Storybook 순서로 맞춘다.
4. 편집 뒤 `npx @google/design.md lint DESIGN.md` 로 깨진 참조·대비·안 쓰는 토큰을 점검한다.
5. 컴포넌트는 Storybook 에서 모든 상태를 확인하고 합의한 뒤에만 화면에 적용한다.
6. 검수 링크 갱신: `npm run build-storybook` → 빌드 결과의 U+FFFD 문자를 `\uFFFD` 로 치환(업로드가 거부된다) → 소개 페이지와 함께 같은 URL 에 재발행(Artifact). 글꼴은 Storybook 에서만 Google Fonts 링크로 불러온다(`.storybook/preview-head.html`).

## 합의 완료 (2026-11-27)

아래 6항목은 모두 제안대로 확정했고, 토큰은 `src/index.css` 에 반영했다. 컴포넌트는 `src/components/shadcn/` 에 만들었고 Storybook 에서 검수한다. **검수·합의 전에는 화면의 `src/components/ui/` 를 교체하지 않는다.**

| # | 항목 | 결정 | 상태 |
|---|---|---|---|
| 1 | 새 토큰 `fg-disabled` · `line-soft` · `on-accent` · `info`/`success`/`warning`(+soft) · `danger-soft` · `rounded-xs` | 추가(`on-accent` 는 채움을 쓰지 않아 뺐다). 눌림·hover 용 `accent-soft-hover/pressed` · `danger-hover/pressed` 도 함께 추가 | 반영 |
| 2 | Button `accent`(채움) · `secondary`(테두리) | 추가, accent 는 화면당 1개 | 반영(shadcn) |
| 3 | Badge(기본·정보·성공·경고·위험) | 추가 | 반영(shadcn) |
| 4 | Popover·Dialog 그림자 | 제거(선으로 구분) | 반영(shadcn), 화면 교체 전 |
| 5 | 상태 규칙 | hover 한 단계 올림 · 눌림 한 단계 내림 · 포커스 2px 링 · 비활성 흐리게 | 반영(shadcn) |
| 6 | 구현 | shadcn/ui 방식(cva + Radix 래퍼 + 토큰 클래스) | 첫 묶음 완료 |

- 검수 결과(2026-11-27): Button accent 는 채움이 너무 쨍해서 **테두리형(후보 C)** 으로, 포커스 링은 흰색 3px 에서 **`focus` `#c8c8cc` 2px(후보 B)** 로 확정했다. 선택 테두리·체크의 `accent`(#b4e45a)는 그대로. Tabs 의 개수는 Badge 로 보여 준다. Popover 는 지금 선(`line-strong`)을 그대로 쓴다. Input·Tag·Dialog·hover 는 그대로 확정.
- 구현 메모: `cn` 은 `clsx` 만 쓴다(`tailwind-merge` 는 우리 글자 크기 토큰 `text-md` 를 글자 색으로 오인해 클래스를 지울 수 있어 쓰지 않는다). 덮어쓰기는 `!` 접미사.
- 구현 완료(`src/components/shadcn/`): Button · Input/Textarea/Field · Badge · Tag/FilterChip · Tabs · Popover · Dialog · Banner · Avatar · ListRow · Card. 화면은 `@/components/ui` 인덱스를 통해 쓴다(`TextField`·`TextArea`·`ConfirmDialog` 는 겉모양을 유지한 얇은 래퍼).
- 화면 교체 완료(2026-11-27). 에디터(MDXEditor 등)는 이 기준에 맞춰 별도로 판단한다.

## Known Gaps

- 목업에 없는 상태(로딩 스켈레톤, 토스트, 빈 상태 일러스트)는 아직 정의하지 않았다.
- 모션(전환 시간·곡선)은 그래프 줌(220ms, ease-out)만 정의돼 있다. 일반 컴포넌트 전환은 미정.
- 접근성 대비는 `fg-muted`·`fg-disabled` 를 `surface` 면 위에서 아직 측정하지 않았다(lint 로 확인 예정).
