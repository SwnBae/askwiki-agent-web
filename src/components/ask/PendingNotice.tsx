import { useEffect, useState } from 'react'

/** 기다린 시간(초). `active` 가 꺼지면 0 으로 돌아간다 */
export function useElapsedSeconds(active: boolean) {
  const [sec, setSec] = useState(0)
  useEffect(() => {
    if (!active) return
    const start = Date.now()
    const t = setInterval(() => setSec(Math.floor((Date.now() - start) / 1000)), 1000)
    return () => {
      clearInterval(t)
      setSec(0)
    }
  }, [active])
  return sec
}

/** 답이 올 때까지 진행 중임을 보인다. 스트리밍이 없고 보통 20~30초 걸리므로 시간 제한은 두지 않는다 */
/** `bare` 면 테두리·면을 그리지 않는다(말풍선 안에서 카드 안의 카드를 피한다) */
export function PendingNotice({ bare = false }: { bare?: boolean }) {
  const sec = useElapsedSeconds(true)
  return (
    <div role="status" className={bare ? undefined : 'rounded-sm border border-line bg-surface px-4 py-3'}>
      <p className="m-0 text-base text-fg-soft">위키를 검색해 답변을 만드는 중입니다… {sec}초</p>
      <p className="m-0 mt-1 text-sm text-fg-muted">보통 20~30초가 걸리고, 더 길어질 수 있습니다. 이 창을 닫지 말고 기다려 주세요.</p>
      <div aria-hidden="true" className="mt-3 h-1 overflow-hidden rounded-full bg-line">
        <div className="h-full w-1/3 rounded-full bg-accent motion-safe:animate-pulse" />
      </div>
    </div>
  )
}
