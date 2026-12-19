import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Panel } from '@xyflow/react'

import { ZoomSlider } from '@/components/react-flow/zoom-slider'
import { Button } from '@/components/ui/button'

import { FlowCanvas } from './flow-canvas'

const defaultNodes = [
  {
    id: '1',
    position: { x: 200, y: 200 },
    data: { label: 'Node' },
  },
]

function ZoomSliderDemo() {
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal')

  return (
    <FlowCanvas defaultNodes={defaultNodes}>
      <ZoomSlider position="top-left" orientation={orientation} />
      <Panel position="bottom-right">
        <Button
          onClick={() => setOrientation(orientation === 'horizontal' ? 'vertical' : 'horizontal')}
        >
          Toggle orientation
        </Button>
      </Panel>
    </FlowCanvas>
  )
}

const meta = {
  title: 'React Flow/ZoomSlider',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <ZoomSliderDemo />,
}
