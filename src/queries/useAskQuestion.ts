import { useMutation } from '@tanstack/react-query'
import { askQuestion } from '@/api/chatApi'

/** 질문 보내기. 자동 재시도 없음(retry: false) — 다시 시도는 사용자가 버튼으로 한다 */
export function useAskQuestion() {
  return useMutation({ mutationFn: askQuestion, retry: false })
}
