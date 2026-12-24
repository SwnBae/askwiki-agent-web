import { ApiError, NETWORK_ERROR } from '@/lib/apiClient'
import { describeApiError, ERROR_MESSAGE } from './errorMessages'

const err = (status: number, code: string) => new ApiError(status, code, '서버 원문')

describe('describeApiError', () => {
  it.each([
    ['AGENT-1001', '질문을 입력해 주세요.'],
    ['AGENT-9001', '지금은 답변할 수 없습니다. 잠시 후 다시 시도해 주세요.'],
    ['AGENT-9002', '지금은 문서를 검색할 수 없습니다. 잠시 후 다시 시도해 주세요.'],
    ['AGENT-9003', '답변을 만들지 못했습니다. 질문을 바꿔 다시 시도해 주세요.'],
    ['AGENT-9004', '답변을 만들지 못했습니다. 잠시 후 다시 시도해 주세요.'],
  ])('%s → 지정 문구', (code, text) => {
    expect(describeApiError(err(400, code))).toBe(text)
  })

  it('네트워크 실패·알 수 없는 코드·ApiError 아님', () => {
    expect(describeApiError(err(0, NETWORK_ERROR))).toBe(ERROR_MESSAGE.network)
    expect(describeApiError(err(400, 'COMM-1001'))).toBe(ERROR_MESSAGE.generic)
    expect(describeApiError(err(500, 'COMM-9001'))).toBe(ERROR_MESSAGE.internal)
    expect(describeApiError(new Error('x'))).toBe(ERROR_MESSAGE.generic)
  })

  it('서버가 준 message 는 노출하지 않는다', () => {
    expect(describeApiError(err(503, 'AGENT-9001'))).not.toContain('서버 원문')
  })
})
