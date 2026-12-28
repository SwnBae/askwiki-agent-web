/** 응답 envelope — askwiki 백엔드와 같다 */
export interface ApiSuccess<T> {
  success: true
  data?: T
}

export interface ApiErrorBody {
  code: string
  message: string
  /** 선택 항목 — 값이 있을 때만 온다 */
  data?: unknown
}

export interface ApiFailure {
  success: false
  error: ApiErrorBody
}

export const ERROR_CODE = {
  // 공통
  BAD_REQUEST: 'COMM-1001',
  INTERNAL: 'COMM-9001',
  // 에이전트
  /** 빈 질문(400) */
  QUESTION_REQUIRED: 'AGENT-1001',
  /** LLM 연결 불가·시간 초과(503) */
  LLM_UNAVAILABLE: 'AGENT-9001',
  /** 위키 검색 실패(503) */
  SEARCH_FAILED: 'AGENT-9002',
  /** 답변을 만들지 못함(500) */
  ANSWER_FAILED: 'AGENT-9003',
  /** LLM 이 빈 답변을 줌(500) */
  EMPTY_ANSWER: 'AGENT-9004',
} as const

export type ErrorCode = (typeof ERROR_CODE)[keyof typeof ERROR_CODE]
