# resume — askwiki-agent-web

> ⚠️ **매 턴 통째로 재투입된다.** 60줄 상한 · **덧붙이지 말고 덮어쓴다.**
> ⛔ 층을 추가·삭제·개명하지 마라. 쓸 게 없으면 `- 없음` 을 적는다.
> ⛔ 층 제목에 날짜를 박지 마라.

## 📍 포인터

| 무엇을 알려면 | 어디를 읽나 |
|---|---|
| 작업 지시서(API·표시 규칙·완료 기준) | 사용자가 준 지시서. 저장소에는 없음(요약은 룰북) |
| 개발 규약·확정 결정 | `.claude/skills/conventions/SKILL.md` |
| 디자인 기준 | `DESIGN.md` · `.claude/design-tokens.md` |
| 화면 | `src/pages/AskPage.tsx` · `src/components/ask/` (스토리: `npm run storybook`) |
| 코드 블록(Pierre) | `src/components/markdown/CodeBlock.tsx` · `MarkdownView.tsx` |
| 목 응답(질문 문구로 상황 고르기) | `src/mocks/handlers/chat.ts` (`여러출처`·`없는내용`·`짝없음`·`연결오류`·`검색오류`) |
| 이전 resume 보관 | `.tasks/archive/` |

## 지금 한 줄

지시서 §5 의 1~7 완료. `/` 에 AskPage(대화 기록형·아이콘+말풍선, 사용자 합의) 연결. 인증 없음.
코드 블록은 사용자 선택 P3 로 Pierre 적용(`React.lazy`, 처음 로딩 불변). typecheck 0 오류 · 테스트 114 통과 · build 통과.
PR #1 은 `main` 에 머지됨. Enter 전송·전송 즉시 입력창 비움·실패 시 질문 복원은 브랜치 `claude/agent-frontend-1798423502` 에 푸시됨(PR 은 아직, 사용자 요청 시).
기록은 새로고침하면 사라진다(제안대로 진행). 남은 것은 서버 `/api/chat` 준비 뒤 실서버 확인뿐이다(실서버는 `VITE_USE_MOCK=false` + `VITE_AGENT_PROXY_TARGET`).

## 다음 1수

1. **서버 `/api/chat` 준비되면** `VITE_USE_MOCK=false` 로 실제 확인(오류 코드별 문구·20~30초 대기·인용 번호 모양) — 왜 먼저: 목으로 할 수 있는 건 끝났다
2. **배포 환경의 `/api/chat` → 8081 라우팅 결정**(리버스 프록시, 또는 `VITE_API_BASE_URL`+CORS) — 개발 프록시는 배포에 적용되지 않는다
3. 질문 길이 제한이 서버에 정해지면 입력창에 반영(지시서 갱신 대기)

## 룰북

- ⛔ **손대지 않을 것**
  - 로그인·토큰·세션 코드를 다시 들이지 않는다(이 앱은 인증 없음 — 사용자 지시)
  - 새 UI 는 Storybook 에서 합의한 뒤 화면에 적용한다
  - 질문 길이 제한·API 필드를 추측해 만들지 않는다
- ✅ **반드시 할 것**
  - 서버 호출은 `lib/apiClient.ts` 만. 요청에 `Authorization` 헤더가 없어야 한다
  - 오래 걸린다(20~30초+): 진행 표시·중복 전송 막기·짧은 시간 제한 금지·자동 재시도 금지
  - 입력: Enter 전송·Shift+Enter 줄바꿈. 한글 조합 중 Enter 는 글자 확정 직후 한 번 보낸다(실제 IME 는 사용자 확인 대기)
  - 보내면 입력창을 바로 비우고, 실패하면 그 질문을 입력창에 되돌려 놓는다(기다리는 사이 새로 쓴 글이 있으면 덮어쓰지 않음)
  - 이전 대화를 기억하지 않는다 — 기록 화면이 이어지는 대화로 오해되지 않게 안내
  - 인용 번호 `[n]`·`[n]:`(출처 목록 모양)은 링크, `[n]: https://…` 링크 정의·`[n](url)` 은 건드리지 않는다
  - 답변은 `MarkdownView`. 출처는 받은 `number` 그대로, 새 탭, 비면 영역 숨김("근거 없음" 단정 금지)
  - 위키에 없는 내용은 오류가 아니라 200 + 빈 sources
  - jsdom 테스트는 `CodeBlock`(Pierre)을 setup 에서 목 처리한다 — 실제 렌더는 Storybook·브라우저로 확인
  - 라우트 추가 후 `routeTree.gen.ts` 재생성(dev/build) 후 커밋
  - 커밋 전 `npm run typecheck` 0 오류
