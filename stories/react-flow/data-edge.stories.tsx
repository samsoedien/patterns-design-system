import { memo } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Handle,
  type Node,
  type NodeProps,
  Position,
  useReactFlow,
} from '@xyflow/react'

import { BaseNode, BaseNodeContent } from '@/components/react-flow/base-node'
import { DataEdge } from '@/components/react-flow/data-edge'
import { Slider } from '@/components/ui/slider'

import { FlowCanvas } from './flow-canvas'

export type CounterNodeType = Node<{ value: number }>

const CounterNode = memo(({ id, data }: NodeProps<CounterNodeType>) => {
  const { updateNodeData } = useReactFlow()

  return (
    <BaseNode>
      <BaseNodeContent className="cuoio:p-5">
        <Slider
          value={[data.value]}
          min={0}
          max={100}
          step={1}
          className="nopan nodrag cuoio:w-24"
          onValueChange={(value) => {
            const next = Array.isArray(value) ? value[0] : value
            if (typeof next !== 'number') return
            updateNodeData(id, (node) => ({
              ...node.data,
              value: next,
            }))
          }}
        />
        <Handle type="source" position={Position.Bottom} />
      </BaseNodeContent>
    </BaseNode>
  )
})

CounterNode.displayName = 'CounterNode'

const defaultNodes = [
  {
    id: '1',
    position: { x: 100, y: 100 },
    type: 'counterNode',
    data: { value: 10 },
  },
  {
    id: '2',
    position: { x: 300, y: 300 },
    data: { label: 'Output' },
  },
]

const nodeTypes = {
  counterNode: CounterNode,
}

const defaultEdges = [
  {
    id: '1->2',
    source: '1',
    target: '2',
    type: 'dataEdge',
    data: { key: 'value' },
  } satisfies DataEdge<CounterNodeType>,
]

const edgeTypes = {
  dataEdge: DataEdge,
}

const meta = {
  title: 'React Flow/DataEdge',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <FlowCanvas
      defaultNodes={defaultNodes}
      nodeTypes={nodeTypes}
      defaultEdges={defaultEdges}
      edgeTypes={edgeTypes}
    />
  ),
}
