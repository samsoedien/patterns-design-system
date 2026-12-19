import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  BaseNode,
  BaseNodeContent,
  BaseNodeHeader,
  BaseNodeHeaderTitle,
} from '@/components/react-flow/base-node'
import { NodeAppendix } from '@/components/react-flow/node-appendix'

import { FlowCanvas } from './flow-canvas'

const NodeAppendixDemo = () => {
  return (
    <BaseNode>
      <NodeAppendix position="bottom" className="cuoio:p-2">
        Add custom content to the node appendix.
      </NodeAppendix>
      <BaseNodeHeader className="cuoio:border-b">
        <BaseNodeHeaderTitle>Custom Node</BaseNodeHeaderTitle>
      </BaseNodeHeader>
      <BaseNodeContent>
        <p>Node Content goes here.</p>
      </BaseNodeContent>
    </BaseNode>
  )
}

const nodeTypes = {
  appendixNode: NodeAppendixDemo,
}

const defaultNodes = [
  {
    id: '1',
    position: { x: 200, y: 200 },
    data: {},
    type: 'appendixNode',
  },
]

const meta = {
  title: 'React Flow/NodeAppendix',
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
