import { apiClient } from '@/lib/apiClient'
import type { ChatAnswer, ChatRequest } from '@/types'

/** 질문하기 — 에이전트 서버(인증 없음). 답이 한 번에 오며 20~30초 이상 걸릴 수 있어 시간 제한을 걸지 않는다 */
export function askQuestion(req: ChatRequest): Promise<ChatAnswer> {
  return apiClient<ChatAnswer>('/api/chat', { method: 'POST', body: req })
}
