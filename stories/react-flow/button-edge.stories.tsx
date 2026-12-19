import { memo } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { type EdgeProps } from '@xyflow/react'
import { MousePointerClick } from 'lucide-react'

import { ButtonEdge } from '@/components/react-flow/button-edge'
import { Button } from '@/components/ui/button'

import { FlowCanvas } from './flow-canvas'

const ButtonEdgeDemo = memo((props: EdgeProps) => {
  const onEdgeClick = () => {
    window.alert('Edge has been clicked!')
  }

  return (
    <ButtonEdge {...props}>
      <Button onClick={onEdgeClick} size="icon" variant="secondary">
        <MousePointerClick size={16} />
      </Button>
    </ButtonEdge>
  )
})

ButtonEdgeDemo.displayName = 'ButtonEdgeDemo'

const defaultNodes = [
  {
    id: '1',
    position: { x: 200, y: 200 },
    data: { label: 'Node' },
  },
  {
    id: '2',
    position: { x: 500, y: 500 },
    data: { label: 'Node' },
  },
]

const defaultEdges = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    type: 'buttonedge',
  },
]

const edgeTypes = {
  buttonedge: ButtonEdgeDemo,
}

const meta = {
  title: 'React Flow/ButtonEdge',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <FlowCanvas defaultNodes={defaultNodes} defaultEdges={defaultEdges} edgeTypes={edgeTypes} />
  ),
}
