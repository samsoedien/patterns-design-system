import { Plus } from 'lucide-react'
import { type ConnectionState, Position, useConnection } from '@xyflow/react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { BaseNode, BaseNodeContent } from '@/components/react-flow/base-node'
import { ButtonHandle } from '@/components/react-flow/button-handle'
import { Button } from '@/components/ui/button'

import { FlowCanvas } from './flow-canvas'

const onClick = () => {
  window.alert('Handle button has been clicked!')
}

const selector = (connection: ConnectionState) => {
  return connection.inProgress
}

const ButtonHandleDemo = () => {
  const connectionInProgress = useConnection(selector)

  return (
    <BaseNode>
      <BaseNodeContent>
        Node with a handle button
        <ButtonHandle type="target" position={Position.Bottom} showButton={!connectionInProgress}>
          <Button onClick={onClick} size="sm" variant="secondary" className="cuoio:rounded-full">
            <Plus size={10} />
          </Button>
        </ButtonHandle>
      </BaseNodeContent>
    </BaseNode>
  )
}

const defaultNodes = [
  {
    id: '1',
    position: { x: 0, y: 0 },
    data: { label: 'Node' },
    type: 'sourceHandleDemo',
  },
]

const nodeTypes = {
  sourceHandleDemo: ButtonHandleDemo,
}

const meta = {
  title: 'React Flow/ButtonHandle',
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
