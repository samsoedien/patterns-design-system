import type { Meta, StoryObj } from '@storybook/react-vite'
import { type Node, Panel } from '@xyflow/react'

import { NodeSearch } from '@/components/react-flow/node-search'

import { FlowCanvas } from './flow-canvas'

type NodeData = {
  label: string
}

const graphSize = 20

const initNodes: Node<NodeData>[] = Array.from({ length: graphSize }, (_, index) => {
  const cols = Math.ceil(Math.sqrt(graphSize))
  const col = index % cols
  const row = Math.floor(index / cols)
  const spacing = 200
  const startX = 100
  const startY = 100

  return {
    id: `node-${index}`,
    data: { label: `Node ${index}` },
    position: {
      x: startX + col * spacing,
      y: startY + row * spacing,
    },
  }
})

const meta = {
  title: 'React Flow/NodeSearch',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <FlowCanvas defaultNodes={initNodes} defaultEdges={[]}>
      <Panel
        className="cuoio:flex cuoio:gap-1 cuoio:rounded-md cuoio:bg-primary-foreground cuoio:p-1 cuoio:text-foreground"
        position="top-left"
      >
        <NodeSearch />
      </Panel>
    </FlowCanvas>
  ),
}
