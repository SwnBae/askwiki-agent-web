import { useId } from 'react'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

const control =
  'box-border w-full border border-line-strong bg-canvas px-3 text-base text-fg placeholder:text-fg-muted enabled:hover:border-fg-disabled aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50'

export function Input({ className, ...rest }: ComponentProps<'input'>) {
  return <input className={cn(control, 'h-10 rounded-md', className)} {...rest} />
}

/** 네이티브 select 를 Input 과 같은 면·테두리로 보여 준다(옵션 목록은 브라우저 것) */
export function Select({ className, ...rest }: ComponentProps<'select'>) {
  return <select className={cn(control, 'h-10 w-auto! rounded-md px-2.5', className)} {...rest} />
}

export function Textarea({ className, ...rest }: ComponentProps<'textarea'>) {
  return <textarea className={cn(control, 'rounded-sm py-3 leading-[1.6] resize-y', className)} {...rest} />
}

export type FieldProps = { label?: string; id?: string; hint?: string; error?: string; className?: string; children: (props: { id: string; 'aria-invalid'?: true; 'aria-describedby'?: string }) => React.ReactNode }

/** 라벨 + 입력 + 도움말/오류. 입력은 render prop 으로 받아 id·aria 를 이어 준다 */
export function Field({ label, id: idProp, hint, error, className, children }: FieldProps) {
  const auto = useId()
  const id = idProp ?? auto
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {label ? (
        <label htmlFor={id} className="text-base text-fg-soft">
          {label}
        </label>
      ) : null}
      {children({ id, ...(error ? { 'aria-invalid': true as const } : {}), ...(describedBy ? { 'aria-describedby': describedBy } : {}) })}
      {hint ? (
        <p id={hintId} className="m-0 text-sm text-fg-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="m-0 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}
