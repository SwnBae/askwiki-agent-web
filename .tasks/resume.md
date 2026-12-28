# resume — askwiki-agent-web

> ⚠️ **매 턴 통째로 재투입된다.** 60줄 상한 · **덧붙이지 말고 덮어쓴다.**
> ⛔ 층을 추가·삭제·개명하지 마라. 쓸 게 없으면 `- 없음` 을 적는다.
> ⛔ 층 제목에 날짜를 박지 마라.

## 📍 포인터

| 무엇을 알려면 | 어디를 읽나 |
|---|---|
| 작업 지시서(API·표시 규칙·완료 기준) | 사용자가 준 지시서(요약은 아래 룰북). 저장소에는 아직 없음 |
| 개발 규약·확정 결정 | `.claude/skills/conventions/SKILL.md` |
| 디자인 기준 | `DESIGN.md` · `.claude/design-tokens.md` |
| 화면 후보 | `src/components/ask/Conversation.stories.tsx` (`npm run storybook`) |
| 목 응답(상황 고르기) | `src/mocks/handlers/chat.ts` (질문에 `여러출처`·`없는내용`·`짝없음`·`연결오류`·`검색오류` 등) |

## 지금 한 줄

지시서 §5 의 1~7 완료. `/` 에 `pages/AskPage.tsx`(대화 기록형, 사용자 합의) 연결: 턴 state + `useAskQuestion`. 기록은 새로고침하면 사라진다(제안대로 진행, 사용자 이의 없음).
동작: 보내기 전 `trim`·빈 질문은 안 보내고 안내 · 기다리는 중 버튼·입력 잠금(중복 전송 불가, 질문 유지) · 성공해야 입력 비움 · 오류면 말풍선+입력 아래 배너, 질문 유지, 「다시 시도」는 실패한 턴을 새 턴으로 교체 · 질문은 지난 대화와 함께 보내지 않는다.
검증: typecheck 0 오류 · 테스트 112 통과 · build 통과 · 목 켠 실제 브라우저에서 흐름·`Authorization` 없음·하단 입력창이 마지막 답변을 가리지 않음 확인.
남은 것은 서버 준비 뒤 실서버 확인뿐이다.
코드 블록: 사용자 선택 P3 로 `MarkdownView` 에 적용 완료 — Pierre(`@pierre/diffs`) `components/markdown/CodeBlock.tsx`(헤더·줄 번호 없음, 긴 줄 줄바꿈), 코드 블록이 처음 나올 때만 지연 로딩(`React.lazy`, 별도 조각 64kB gzip, 처음 로딩 불변). `rehype-highlight`·`highlight.js` 제거. Shadow DOM 이라 색은 `unsafeCSS` 로 토큰을 넣는다. jsdom 에선 테스트 setup 이 `CodeBlock` 을 대체물로 목 처리(실제 렌더는 Storybook·브라우저).

## 다음 1수

1. **서버 `/api/chat` 이 준비되면** `VITE_USE_MOCK=false`+`VITE_AGENT_PROXY_TARGET` 으로 실제 확인(오류 코드별 문구·20~30초 대기·인용 번호 모양) — 왜 먼저: 목으로 할 수 있는 건 끝났고 막힌 것이 실서버뿐이다
2. **배포 환경에서 `/api/chat` 을 8081 로 보내는 방법** 결정(개발 프록시는 배포에 적용되지 않는다 — 리버스 프록시 또는 `VITE_API_BASE_URL`+CORS)
3. 질문 길이 제한이 서버에 정해지면 입력창에 반영(지시서 갱신 대기)

## 룰북

- ⛔ **손대지 않을 것**
  - 로그인·토큰·세션 코드를 다시 들이지 않는다(이 앱은 인증 없음 — 사용자 지시)
  - 새 UI 는 Storybook 에서 합의한 뒤 화면에 적용한다
  - 질문 길이 제한·API 필드를 추측해 만들지 않는다
- ✅ **반드시 할 것**
  - 서버 호출은 `lib/apiClient.ts` 만. 요청에 `Authorization` 헤더가 없어야 한다
  - 오래 걸린다(20~30초+): 진행 표시·중복 전송 막기·짧은 시간 제한 금지·자동 재시도 금지. 실패해도 질문을 지우지 않는다
  - 이전 대화를 기억하지 않는다 — 지난 질문을 쌓아 보여 줄 때 이어지는 대화로 오해하지 않게 안내
  - 답변은 `MarkdownView`. 출처는 받은 `number` 그대로(1부터 다시 매기지 않음), 새 탭으로 열고, 비면 영역을 숨긴다("근거 없음" 단정 금지)
  - 위키에 없는 내용은 오류가 아니라 200 + 빈 sources
  - 라우트 추가 후 `routeTree.gen.ts` 재생성(dev/build) 후 커밋
  - 커밋 전 `npm run typecheck` 0 오류
