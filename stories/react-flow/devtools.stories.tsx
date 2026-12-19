import type { Meta, StoryObj } from '@storybook/react-vite'

import { DevTools } from '@/components/react-flow/devtools'

import { FlowCanvas } from './flow-canvas'

const defaultNodes = [
  {
    id: '1a',
    type: 'input',
    data: { label: 'Node 1' },
    position: { x: 250, y: 5 },
  },
]

const meta = {
  title: 'React Flow/DevTools',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <FlowCanvas defaultNodes={defaultNodes}>
      <DevTools position="top-left" />
    </FlowCanvas>
  ),
}
