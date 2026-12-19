import { memo } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Position } from '@xyflow/react'

import { BaseNode } from '@/components/react-flow/base-node'
import { LabeledHandle } from '@/components/react-flow/labeled-handle'

import { FlowCanvas } from './flow-canvas'

const LabeledHandleDemo = memo(() => {
  return (
    <BaseNode className="cuoio:flex cuoio:px-0 cuoio:py-5">
      <LabeledHandle id="target-1" title="Some Input" type="target" position={Position.Left} />
      <LabeledHandle id="source-1" title="Some Output" type="source" position={Position.Right} />
    </BaseNode>
  )
})

LabeledHandleDemo.displayName = 'LabeledHandleDemo'

const defaultNodes = [
  {
    id: '1',
    position: { x: 200, y: 200 },
    data: {},
    type: 'labeledHandle',
  },
]

const nodeTypes = {
  labeledHandle: LabeledHandleDemo,
}

const meta = {
  title: 'React Flow/LabeledHandle',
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
