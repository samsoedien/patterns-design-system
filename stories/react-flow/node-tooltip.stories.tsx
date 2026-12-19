import { memo } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Position } from '@xyflow/react'

import { BaseNode, BaseNodeContent } from '@/components/react-flow/base-node'
import {
  NodeTooltip,
  NodeTooltipContent,
  NodeTooltipTrigger,
} from '@/components/react-flow/node-tooltip'

import { FlowCanvas } from './flow-canvas'

const NodeTooltipDemo = memo(() => {
  return (
    <NodeTooltip>
      <NodeTooltipContent position={Position.Top} className="cuoio:text-center">
        You can display any content here, like text, images, or even components. <br />
        The tooltip will appear when you hover over the trigger.
      </NodeTooltipContent>
      <BaseNode className="cuoio:w-64 cuoio:text-center">
        <BaseNodeContent className="cuoio:flex cuoio:flex-col cuoio:items-center">
          <NodeTooltipTrigger className="cuoio:rounded cuoio:border cuoio:border-gray-300 cuoio:p-2 cuoio:text-lg cuoio:font-bold">
            Hover me! ⭐️
          </NodeTooltipTrigger>
          <span>You can add more content that does not trigger the tooltip.</span>
        </BaseNodeContent>
      </BaseNode>
    </NodeTooltip>
  )
})

NodeTooltipDemo.displayName = 'NodeTooltipDemo'

const nodeTypes = {
  nodeTooltip: NodeTooltipDemo,
}

const defaultNodes = [
  {
    id: '1',
    position: { x: 200, y: 200 },
    data: {},
    type: 'nodeTooltip',
  },
]

const meta = {
  title: 'React Flow/NodeTooltip',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <FlowCanvas defaultNodes={defaultNodes} nodeTypes={nodeTypes} />,
}
