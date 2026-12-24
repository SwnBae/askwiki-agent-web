export interface ChatRequest {
  question: string
}

export interface ChatSource {
  /** 답변 속 `[2]` 와 짝이 되는 번호. 1부터 이어지지 않을 수 있다 */
  number: number
  title: string
  /** 글 화면의 전체 주소 */
  link: string
}

export interface ChatAnswer {
  /** 마크다운이 섞일 수 있다. 근거는 `[2]`·`[1][2]`·`[1, 2]` 로 표시된다 */
  answer: string
  /** 답변에 쓴 글만 온다. 없으면 빈 배열 */
  sources: ChatSource[]
}
