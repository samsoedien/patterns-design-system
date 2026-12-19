import type { Meta, StoryObj } from '@storybook/react-vite'

import { BaseNode, BaseNodeContent } from '@/components/react-flow/base-node'
import { NodeStatusIndicator } from '@/components/react-flow/node-status-indicator'

import { FlowCanvas } from './flow-canvas'

const LoadingNode = () => {
  return (
    <NodeStatusIndicator status="loading" variant="border">
      <BaseNode>
        <BaseNodeContent>This node is loading...</BaseNodeContent>
      </BaseNode>
    </NodeStatusIndicator>
  )
}

const defaultNodes = [
  {
    id: '1',
    position: { x: 120, y: 160 },
    type: 'loadingNode',
    data: {},
  },
]

const nodeTypes = {
  loadingNode: LoadingNode,
}

const meta = {
  title: 'React Flow/NodeStatusIndicator',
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
