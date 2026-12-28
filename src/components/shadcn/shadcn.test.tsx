import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Badge, Button, Card, Dialog, DialogContent, DialogTitle, Field, FilterChip, Input, ListRow, Select, Popover, PopoverContent, PopoverTrigger, Tabs, TabsContent, TabsList, TabsTrigger, Tag, Textarea } from './index'

describe('shadcn Button', () => {
  it('기본은 type=button 이고 변형마다 면·글자 토큰이 다르다', () => {
    render(
      <>
        <Button>기본</Button>
        <Button variant="accent">강조</Button>
        <Button variant="secondary">보조</Button>
        <Button variant="danger">삭제</Button>
        <Button variant="ghost">고스트</Button>
        <Button variant="text">텍스트</Button>
      </>,
    )
    expect(screen.getByRole('button', { name: '기본' })).toHaveAttribute('type', 'button')
    expect(screen.getByRole('button', { name: '기본' })).toHaveClass('bg-surface', 'text-brand-fg')
    expect(screen.getByRole('button', { name: '강조' })).toHaveClass('bg-accent-soft', 'border-accent-line', 'text-accent')
    expect(screen.getByRole('button', { name: '보조' })).toHaveClass('bg-transparent', 'border-line-strong')
    expect(screen.getByRole('button', { name: '삭제' })).toHaveClass('bg-danger')
    expect(screen.getByRole('button', { name: '텍스트' })).toHaveClass('min-h-10')
  })

  it('hover·눌림 규칙은 활성 상태에서만 적용되고, 비활성은 눌러도 반응하지 않는다', async () => {
    const onClick = vi.fn()
    render(<Button variant="accent" disabled onClick={onClick}>비활성</Button>)
    const btn = screen.getByRole('button', { name: '비활성' })
    expect(btn).toHaveClass('enabled:hover:bg-accent-soft-hover', 'enabled:active:bg-accent-soft-pressed', 'disabled:opacity-50')
    await userEvent.click(btn)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('className 으로 덮어쓸 수 있다', () => {
    render(<Button className="w-full">넓게</Button>)
    expect(screen.getByRole('button', { name: '넓게' })).toHaveClass('w-full')
  })
})

describe('shadcn Badge · Tag · FilterChip', () => {
  it('Badge 변형은 의미 색의 soft 면과 같은 색 글자를 쓴다', () => {
    render(
      <>
        <Badge>기본</Badge>
        <Badge variant="info">정보</Badge>
        <Badge variant="success">성공</Badge>
        <Badge variant="warning">경고</Badge>
        <Badge variant="danger">위험</Badge>
      </>,
    )
    expect(screen.getByText('기본')).toHaveClass('bg-surface-raised', 'rounded-xs')
    expect(screen.getByText('정보')).toHaveClass('bg-info-soft', 'text-info')
    expect(screen.getByText('성공')).toHaveClass('bg-success-soft', 'text-success')
    expect(screen.getByText('경고')).toHaveClass('bg-warning-soft', 'text-warning')
    expect(screen.getByText('위험')).toHaveClass('bg-danger-soft', 'text-danger')
  })

  it('Tag 의 ✕ 는 removable 일 때만 보이고 이름이 붙는다', async () => {
    const onRemove = vi.fn()
    const { rerender } = render(<Tag>인증</Tag>)
    expect(screen.queryByRole('button')).toBeNull()
    rerender(<Tag removable onRemove={onRemove}>인증</Tag>)
    await userEvent.click(screen.getByRole('button', { name: '인증 태그 삭제' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it('FilterChip 은 aria-pressed 로 선택을 알리고 선택 면(accent-soft)을 쓴다', () => {
    const { rerender } = render(<FilterChip pressed={false}>쿠키</FilterChip>)
    expect(screen.getByRole('button', { name: '쿠키' })).toHaveAttribute('aria-pressed', 'false')
    rerender(<FilterChip pressed>쿠키</FilterChip>)
    expect(screen.getByRole('button', { name: '쿠키' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: '쿠키' })).toHaveClass('bg-surface-hover', 'border-fg-muted')
  })
})

describe('shadcn Field · Input · Textarea', () => {
  it('라벨·도움말·오류가 입력에 이어진다', () => {
    render(
      <Field label="제목" hint="최대 100자" error="제목을 입력해 주세요">
        {(p) => <Input {...p} />}
      </Field>,
    )
    const input = screen.getByLabelText('제목')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    const ids = input.getAttribute('aria-describedby')!.split(' ')
    expect(ids).toHaveLength(2)
    expect(screen.getByText('제목을 입력해 주세요')).toHaveAttribute('id', ids[0])
    expect(screen.getByText('최대 100자')).toHaveAttribute('id', ids[1])
    expect(input).toHaveClass('h-10', 'rounded-md', 'aria-invalid:border-danger')
  })

  it('오류가 없으면 aria-invalid 를 붙이지 않고, Textarea 는 같은 면·테두리를 쓴다', () => {
    render(
      <Field label="본문">
        {(p) => <Textarea {...p} />}
      </Field>,
    )
    const area = screen.getByLabelText('본문')
    expect(area).not.toHaveAttribute('aria-invalid')
    expect(area).not.toHaveAttribute('aria-describedby')
    expect(area).toHaveClass('bg-canvas', 'border-line-strong', 'rounded-sm')
  })
})

describe('shadcn Tabs · Popover · Dialog', () => {
  it('Tabs 는 누른 탭의 내용을 보이고 활성 탭은 굵게 표시한다', async () => {
    render(
      <Tabs defaultValue="a">
        <TabsList aria-label="전환">
          <TabsTrigger value="a">본문</TabsTrigger>
          <TabsTrigger value="b">의견</TabsTrigger>
        </TabsList>
        <TabsContent value="a">A 내용</TabsContent>
        <TabsContent value="b">B 내용</TabsContent>
      </Tabs>,
    )
    expect(screen.getByText('A 내용')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('tab', { name: '의견' }))
    expect(screen.getByText('B 내용')).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: '의견' })).toHaveAttribute('data-state', 'active')
    expect(screen.getByRole('tab', { name: '의견' })).toHaveClass('data-[state=active]:font-bold')
  })

  it('Popover 는 그림자 없이 선으로 구분한다', async () => {
    render(
      <Popover>
        <PopoverTrigger>열기</PopoverTrigger>
        <PopoverContent aria-label="명단">내용</PopoverContent>
      </Popover>,
    )
    await userEvent.click(screen.getByRole('button', { name: '열기' }))
    const pop = await screen.findByRole('dialog', { name: '명단' })
    expect(pop).toHaveClass('border-line-strong', 'bg-surface-raised')
    expect(pop.className).not.toMatch(/shadow/)
  })

  it('Dialog 는 제목으로 이름이 붙고 그림자가 없다', () => {
    render(
      <Dialog open>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>참고 문서</DialogTitle>
        </DialogContent>
      </Dialog>,
    )
    const dlg = screen.getByRole('dialog', { name: '참고 문서' })
    expect(dlg).toHaveClass('bg-surface-raised', 'w-[480px]')
    expect(dlg.className).not.toMatch(/shadow/)
  })
})

describe('shadcn ListRow · Card', () => {
  it('ListRow 는 aria-pressed 로 선택을 알리고 선택 면(accent-soft)과 hover·눌림 규칙을 가진다', async () => {
    const onClick = vi.fn()
    const { rerender } = render(<ListRow selected={false} onClick={onClick}>문서 A</ListRow>)
    const row = screen.getByRole('button', { name: '문서 A' })
    expect(row).toHaveAttribute('aria-pressed', 'false')
    expect(row).toHaveClass('border-transparent', 'enabled:hover:bg-surface-hover', 'enabled:active:bg-surface')
    await userEvent.click(row)
    expect(onClick).toHaveBeenCalledTimes(1)
    rerender(<ListRow selected onClick={onClick}>문서 A</ListRow>)
    expect(screen.getByRole('button', { name: '문서 A' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: '문서 A' })).toHaveClass('border-accent-line', 'bg-accent-soft')
  })

  it('Card 는 surface 면 + line 테두리 + 안쪽 14 이고 그림자가 없다', () => {
    render(<Card data-testid="card">내용</Card>)
    const card = screen.getByTestId('card')
    expect(card).toHaveClass('bg-surface', 'border-line', 'rounded-lg', 'p-3.5')
    expect(card.className).not.toMatch(/shadow/)
  })
})

describe('shadcn Select · FilterChip size', () => {
  it('Select 는 Input 과 같은 면·테두리이고 폭은 내용에 맞춘다', () => {
    render(
      <Select aria-label="옵션">
        <option>제목</option>
      </Select>,
    )
    expect(screen.getByRole('combobox', { name: '옵션' })).toHaveClass('bg-canvas', 'border-line-strong', 'h-10', 'rounded-md', 'w-auto!')
  })

  it('FilterChip sm 은 높이 30 · 12px 글자다', () => {
    render(<FilterChip pressed={false} size="sm">쿠키</FilterChip>)
    expect(screen.getByRole('button', { name: '쿠키' })).toHaveClass('h-[30px]', 'text-xs')
  })
})
