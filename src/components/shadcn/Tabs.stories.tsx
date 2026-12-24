import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'

const meta: Meta<typeof Tabs> = { title: '컴포넌트/새(shadcn)/Tabs', component: Tabs, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Tabs>

export const Default: Story = {
  name: '개수는 Badge 로 (채택)',
  render: () => (
    <Tabs defaultValue="read" className="w-[560px]">
      <TabsList aria-label="문서 보기 전환">
        <TabsTrigger value="read">본문</TabsTrigger>
        <TabsTrigger value="refs">참고문서 <Badge className="ml-1">6</Badge></TabsTrigger>
        <TabsTrigger value="talk">의견 <Badge className="ml-1">5</Badge></TabsTrigger>
        <TabsTrigger value="graph">Document Graph</TabsTrigger>
      </TabsList>
      <TabsContent value="read" className="pt-6 text-base">본문 내용</TabsContent>
      <TabsContent value="refs" className="pt-6 text-base">참고문서 내용</TabsContent>
      <TabsContent value="talk" className="pt-6 text-base">의견 내용</TabsContent>
      <TabsContent value="graph" className="pt-6 text-base">그래프 내용</TabsContent>
    </Tabs>
  ),
}
