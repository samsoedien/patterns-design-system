import { memo } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { type Node } from '@xyflow/react'

import { GroupNode } from '@/components/react-flow/labeled-group-node'

import { FlowCanvas } from './flow-canvas'

const LabeledGroupNodeDemo = memo(() => <GroupNode label="Label" />)

LabeledGroupNodeDemo.displayName = 'LabeledGroupNodeDemo'

const nodeTypes = {
  labeledGroupNode: LabeledGroupNodeDemo,
}

const defaultNodes: Node[] = [
  {
    id: '1',
    position: { x: 200, y: 200 },
    data: { label: 'Group Node' },
    width: 380,
    height: 200,
    type: 'labeledGroupNode',
  },
  {
    id: '2',
    position: { x: 50, y: 100 },
    data: { label: 'Node' },
    type: 'default',
    parentId: '1',
    extent: 'parent',
  },
  {
    id: '3',
    position: { x: 200, y: 50 },
    data: { label: 'Node' },
    type: 'default',
    parentId: '1',
    extent: 'parent',
  },
]

const meta = {
  title: 'React Flow/LabeledGroupNode',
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
