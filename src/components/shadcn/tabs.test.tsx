import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'

function Demo() {
  const [value, setValue] = useState('body')
  return (
    <Tabs value={value} onValueChange={setValue}>
      <TabsList aria-label="문서 탭">
        <TabsTrigger value="body">본문</TabsTrigger>
        <TabsTrigger value="docs">참고문서 4</TabsTrigger>
      </TabsList>
      <TabsContent value="body">본문 내용</TabsContent>
      <TabsContent value="docs">참고 내용</TabsContent>
    </Tabs>
  )
}

describe('Tabs', () => {
  it('클릭하면 선택 탭과 패널이 바뀐다', async () => {
    render(<Demo />)
    expect(screen.getByRole('tab', { name: '본문' })).toHaveAttribute('aria-selected', 'true')
    await userEvent.click(screen.getByRole('tab', { name: '참고문서 4' }))
    expect(screen.getByRole('tab', { name: '참고문서 4' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('참고 내용')
  })
  it('방향키로 탭 이동', async () => {
    render(<Demo />)
    screen.getByRole('tab', { name: '본문' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: '참고문서 4' })).toHaveFocus()
  })
})
