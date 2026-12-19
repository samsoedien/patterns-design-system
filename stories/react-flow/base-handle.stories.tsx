import { memo } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Position } from '@xyflow/react'

import { BaseHandle } from '@/components/react-flow/base-handle'
import { BaseNode, BaseNodeContent } from '@/components/react-flow/base-node'

import { FlowCanvas } from './flow-canvas'

const BaseHandleDemo = memo(() => {
  return (
    <BaseNode>
      <BaseNodeContent>
        <BaseHandle id="target-1" type="target" position={Position.Left} />
        <div>A node with two handles</div>
        <BaseHandle id="source-1" type="source" position={Position.Right} />
      </BaseNodeContent>
    </BaseNode>
  )
})

BaseHandleDemo.displayName = 'BaseHandleDemo'

const defaultNodes = [
  {
    id: '1',
    position: { x: 200, y: 200 },
    data: {},
    type: 'baseHandle',
  },
]

const nodeTypes = {
  baseHandle: BaseHandleDemo,
}

const meta = {
  title: 'React Flow/BaseHandle',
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
