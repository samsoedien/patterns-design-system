import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  AnimatedSvgEdge,
  type AnimatedSvgEdge as AnimatedSvgEdgeType,
} from '@/components/react-flow/animated-svg-edge'

import { FlowCanvas } from './flow-canvas'

const defaultNodes = [
  {
    id: '1',
    position: { x: 200, y: 200 },
    data: { label: 'A' },
  },
  {
    id: '2',
    position: { x: 400, y: 400 },
    data: { label: 'B' },
  },
]

const defaultEdges = [
  {
    id: '1->2',
    source: '1',
    target: '2',
    type: 'animatedSvgEdge',
    data: {
      duration: 2,
      shape: 'package',
      path: 'smoothstep',
    },
  } satisfies AnimatedSvgEdgeType,
]

const edgeTypes = {
  animatedSvgEdge: AnimatedSvgEdge,
}

const meta = {
  title: 'React Flow/AnimatedSvgEdge',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <FlowCanvas defaultNodes={defaultNodes} edgeTypes={edgeTypes} defaultEdges={defaultEdges} />
  ),
}
