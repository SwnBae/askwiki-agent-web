/** 클래스 문자열 결합(falsy 제외). ui 프리미티브 내부용 */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}
