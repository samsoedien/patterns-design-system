import { memo } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { PlaceholderNode } from '@/components/react-flow/placeholder-node'

import { FlowCanvas } from './flow-canvas'

const PlaceholderNodeDemo = memo(() => {
  return (
    <PlaceholderNode>
      <div>+</div>
    </PlaceholderNode>
  )
})

PlaceholderNodeDemo.displayName = 'PlaceholderNodeDemo'

const nodeTypes = {
  placeholderNode: PlaceholderNodeDemo,
}

const defaultNodes = [
  {
    id: '1',
    data: { label: 'Original Node' },
    position: { x: 0, y: 0 },
    type: 'default',
  },
  {
    id: '2',
    data: {},
    position: { x: 0, y: 150 },
    type: 'placeholderNode',
  },
]

const defaultEdges = [
  {
    id: '1=>2',
    source: '1',
    target: '2',
    type: 'default',
    animated: true,
  },
]

const meta = {
  title: 'React Flow/PlaceholderNode',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <FlowCanvas defaultNodes={defaultNodes} defaultEdges={defaultEdges} nodeTypes={nodeTypes} />
  ),
}
