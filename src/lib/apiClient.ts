import type { ApiFailure } from '@/types'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

/** 네트워크 자체가 실패했을 때(서버 응답 없음) 쓰는 코드 */
export const NETWORK_ERROR = 'NETWORK'
/** 서버가 envelope 형식이 아닌 응답을 줬을 때 */
export const UNKNOWN_ERROR = 'UNKNOWN'

export class ApiError extends Error {
  status: number
  code: string
  body?: unknown
  /** 응답의 `error.data`(선택). 없으면 undefined */
  data?: unknown

  constructor(status: number, code: string, message: string, body?: unknown, data?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.body = body
    this.data = data
  }
}

export interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown
}

function buildUrl(path: string) {
  return BASE_URL ? `${BASE_URL}${path}` : new URL(path, globalThis.location.origin).toString()
}

async function toApiError(res: Response): Promise<ApiError> {
  const body: unknown = await res.json().catch(() => undefined)
  const failure = body as Partial<ApiFailure> | undefined
  if (failure?.error?.code) {
    return new ApiError(res.status, failure.error.code, failure.error.message ?? '요청 실패', body, failure.error.data)
  }
  return new ApiError(res.status, UNKNOWN_ERROR, res.statusText || '요청 실패', body)
}

async function send<T>(path: string, options: ApiRequestOptions): Promise<T> {
  const { body, headers, ...init } = options

  let res: Response
  try {
    res = await fetch(buildUrl(path), {
      ...init,
      headers: {
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, NETWORK_ERROR, '서버에 연결할 수 없습니다.')
  }

  if (!res.ok) throw await toApiError(res)

  if (res.status === 204) return undefined as T
  const json = (await res.json().catch(() => undefined)) as { data?: T } | undefined
  return json?.data as T
}

/** 모든 서버 호출의 단일 진입점. 성공이면 envelope 의 data 를 돌려주고, 실패면 ApiError 를 던진다 */
export function apiClient<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  return send<T>(path, options)
}
