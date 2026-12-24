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
| 화면 후보 | `src/components/ask/AskLayouts.stories.tsx` (`npm run storybook`) |
| 목 응답(상황 고르기) | `src/mocks/handlers/chat.ts` (질문에 `여러출처`·`없는내용`·`짝없음`·`연결오류`·`검색오류` 등) |

## 지금 한 줄

askwiki-client 에서 공통 뼈대만 옮겨 왔다(로그인·위키 화면 제외, 인증 없음). 데이터 계층 완료(타입·`chatApi`·오류 문구·MSW 목·`useAskQuestion`·dev 프록시 `/api/chat`→8081). 인용 번호 변환 `lib/citations.ts` 완료. 화면 조각 완료: `components/ask/`(`AskForm`·`PendingNotice`·`AnswerView`·`SourceList`, props 로만 동작·서버 무관).
화면 배치는 미정이다. 사용자 결정: **Storybook 후보를 보고 고른다.** 후보 A(한 화면)·B(대화 기록형)·C(좌우 분할)를 `components/ask/AskLayouts.stories.tsx` 에 올렸다(상태: 처음·기다림·답변·출처 없음·오류). 고르기 전에는 `routes/` 에 적용하지 않는다.
typecheck 0 오류 · 테스트 통과 · build 통과.

## 다음 1수

1. **사용자가 후보(A/B/C)를 고르면** 그 배치로 `pages/AskPage.tsx`+`routes/index.tsx` 를 만들고 `useAskQuestion` 을 잇는다 — 왜 먼저: 데이터·조각은 끝났고 배치 결정만 남았다. B·C 는 기록 상태(zustand 가 아닌 컴포넌트 state)를 새로 설계해야 한다
2. 선택 뒤 안 쓴 후보 스토리 정리, 화면 통합 테스트(보내기→기다림→답변, 오류 시 질문 유지, 중복 전송 막기)
3. 서버 `/api/chat` 이 준비되면 목을 끄고 실제 확인. 배포 환경의 8081 라우팅은 미정

## 룰북

- ⛔ **손대지 않을 것**
  - 로그인·토큰·세션 코드를 다시 들이지 않는다(이 앱은 인증 없음 — 사용자 지시)
  - 합의 전에 화면을 `routes/` 에 확정하지 않는다
  - 질문 길이 제한·API 필드를 추측해 만들지 않는다
- ✅ **반드시 할 것**
  - 서버 호출은 `lib/apiClient.ts` 만. 요청에 `Authorization` 헤더가 없어야 한다
  - 오래 걸린다(20~30초+): 진행 표시·중복 전송 막기·짧은 시간 제한 금지·자동 재시도 금지. 실패해도 질문을 지우지 않는다
  - 이전 대화를 기억하지 않는다 — 지난 질문을 쌓아 보여 줄 때 이어지는 대화로 오해하지 않게 안내
  - 답변은 `MarkdownView`. 출처는 받은 `number` 그대로(1부터 다시 매기지 않음), 새 탭으로 열고, 비면 영역을 숨긴다("근거 없음" 단정 금지)
  - 위키에 없는 내용은 오류가 아니라 200 + 빈 sources
  - 라우트 추가 후 `routeTree.gen.ts` 재생성(dev/build) 후 커밋
  - 커밋 전 `npm run typecheck` 0 오류
