import { memo } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { type FitViewOptions } from '@xyflow/react'
import { Rocket } from 'lucide-react'

import {
  BaseNode,
  BaseNodeContent,
  BaseNodeFooter,
  BaseNodeHeader,
  BaseNodeHeaderTitle,
} from '@/components/react-flow/base-node'
import { Button } from '@/components/ui/button'

import { FlowCanvas } from './flow-canvas'

const BaseNodeFullDemo = memo(() => {
  return (
    <BaseNode className="cuoio:w-96">
      <BaseNodeHeader className="cuoio:border-b">
        <Rocket className="cuoio:size-4" />
        <BaseNodeHeaderTitle>Header</BaseNodeHeaderTitle>
      </BaseNodeHeader>
      <BaseNodeContent>
        <h3 className="cuoio:text-lg cuoio:font-bold">Content</h3>
        <p className="cuoio:text-xs">
          This is a full-featured node with a header, content, and footer. You can customize it as
          needed.
        </p>
      </BaseNodeContent>
      <BaseNodeFooter>
        <h4 className="cuoio:text-md cuoio:self-start cuoio:font-bold">Footer</h4>
        <Button variant="outline" className="nodrag cuoio:w-full">
          Action 1
        </Button>
      </BaseNodeFooter>
    </BaseNode>
  )
})

BaseNodeFullDemo.displayName = 'BaseNodeFullDemo'

const nodeTypes = {
  baseNodeFull: BaseNodeFullDemo,
}

const defaultNodes = [
  {
    id: '2',
    position: { x: 200, y: 200 },
    data: {},
    type: 'baseNodeFull',
  },
]

const fitViewOptions: FitViewOptions = {
  padding: '100px',
}

const meta = {
  title: 'React Flow/BaseNode',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <FlowCanvas defaultNodes={defaultNodes} nodeTypes={nodeTypes} fitViewOptions={fitViewOptions} />
  ),
}
