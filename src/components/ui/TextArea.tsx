import type { ComponentProps } from 'react'
import { Field, Textarea } from '../shadcn'

export type TextAreaProps = Omit<ComponentProps<'textarea'>, 'id'> & {
  label?: string
  id?: string
  error?: string
  hint?: string
}

/** 라벨(선택) + 여러 줄 입력 + 도움말/오류. 안쪽은 shadcn `Field`·`Textarea` 를 쓴다 */
export function TextArea({ label, id, error, hint, className, ...rest }: TextAreaProps) {
  return (
    <Field {...(label ? { label } : {})} {...(id ? { id } : {})} {...(error ? { error } : {})} {...(hint ? { hint } : {})}>
      {(aria) => <Textarea {...aria} {...(className ? { className } : {})} {...rest} />}
    </Field>
  )
}
