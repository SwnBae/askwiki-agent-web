import { askQuestion } from '@/api/chatApi'

describe('chat 목 핸들러', () => {
  it('일반 답변: 출처 1개, 번호는 2', async () => {
    const r = await askQuestion({ question: '행 잠금은 어떻게 해?' })
    expect(r.sources).toHaveLength(1)
    expect(r.sources[0].number).toBe(2)
  })

  it('출처 여러 개: [1, 3] 과 [1][3] 모양이 섞인다', async () => {
    const r = await askQuestion({ question: '여러출처' })
    expect(r.answer).toContain('[1, 3]')
    expect(r.answer).toContain('[1][3]')
    expect(r.sources.map((s) => s.number)).toEqual([1, 3])
  })

  it('위키에 없는 내용: 200 에 빈 sources', async () => {
    const r = await askQuestion({ question: '없는내용' })
    expect(r.sources).toEqual([])
  })

  it('짝 없는 번호: 답변의 [9] 는 sources 에 없다', async () => {
    const r = await askQuestion({ question: '짝없음' })
    expect(r.answer).toContain('[9]')
    expect(r.sources.some((s) => s.number === 9)).toBe(false)
  })

  it('콜론 출처: 답변에 `[5]:` 줄이 있고 sources 는 5번 하나', async () => {
    const r = await askQuestion({ question: '콜론출처' })
    expect(r.answer).toContain('[5]: 락 개요')
    expect(r.sources.map((s) => s.number)).toEqual([5])
  })

  it.each([
    ['연결오류', 'AGENT-9001'],
    ['검색오류', 'AGENT-9002'],
  ])('%s → %s', async (question, code) => {
    await expect(askQuestion({ question })).rejects.toMatchObject({ code })
  })

  it('공백만 있으면 AGENT-1001 (서버가 앞뒤 공백을 지운다)', async () => {
    await expect(askQuestion({ question: '   ' })).rejects.toMatchObject({ status: 400, code: 'AGENT-1001' })
  })
})
