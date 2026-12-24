import type { ComponentProps } from 'react'
import { Field, Input } from '../shadcn'

export type TextFieldProps = Omit<ComponentProps<'input'>, 'id'> & {
  label: string
  id?: string
  error?: string
  hint?: string
}

/** 라벨 + 입력칸 + 도움말/오류. 겉모양(속성)은 그대로 두고 안쪽은 shadcn `Field`·`Input` 을 쓴다 */
export function TextField({ label, id, error, hint, className, ...rest }: TextFieldProps) {
  return (
    <Field label={label} {...(id ? { id } : {})} {...(error ? { error } : {})} {...(hint ? { hint } : {})}>
      {(aria) => <Input {...aria} {...(className ? { className } : {})} {...rest} />}
    </Field>
  )
}
