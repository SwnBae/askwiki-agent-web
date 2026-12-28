import { ApiError, NETWORK_ERROR } from '@/lib/apiClient'
import { ERROR_CODE } from '@/types'

/** 서버 오류를 사용자 안내 문구로 바꾼다. 서버가 준 message 는 노출하지 않는다(코드별 한글 문구만 쓴다) */
export const ERROR_MESSAGE = {
  network: '서버에 연결할 수 없습니다. 네트워크 상태를 확인해 주세요.',
  internal: '일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
  questionRequired: '질문을 입력해 주세요.',
  llmUnavailable: '지금은 답변할 수 없습니다. 잠시 후 다시 시도해 주세요.',
  searchFailed: '지금은 문서를 검색할 수 없습니다. 잠시 후 다시 시도해 주세요.',
  answerFailed: '답변을 만들지 못했습니다. 질문을 바꿔 다시 시도해 주세요.',
  emptyAnswer: '답변을 만들지 못했습니다. 잠시 후 다시 시도해 주세요.',
  generic: '잠시 후 다시 시도해 주세요.',
} as const

const BY_CODE: Record<string, string> = {
  [NETWORK_ERROR]: ERROR_MESSAGE.network,
  [ERROR_CODE.INTERNAL]: ERROR_MESSAGE.internal,
  [ERROR_CODE.QUESTION_REQUIRED]: ERROR_MESSAGE.questionRequired,
  [ERROR_CODE.LLM_UNAVAILABLE]: ERROR_MESSAGE.llmUnavailable,
  [ERROR_CODE.SEARCH_FAILED]: ERROR_MESSAGE.searchFailed,
  [ERROR_CODE.ANSWER_FAILED]: ERROR_MESSAGE.answerFailed,
  [ERROR_CODE.EMPTY_ANSWER]: ERROR_MESSAGE.emptyAnswer,
}

/** 코드별 한글 안내. ApiError 가 아니면 일반 문구를 준다.
 *  COMM-1001(요청 형식 오류)은 askwiki 의 "기존 문구 규칙"(일반 문구)을 따른다 */
export function describeApiError(e: unknown): string {
  if (e instanceof ApiError) return BY_CODE[e.code] ?? ERROR_MESSAGE.generic
  return ERROR_MESSAGE.generic
}
