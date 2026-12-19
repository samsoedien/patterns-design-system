import type { Meta, StoryObj } from '@storybook/react-vite'

import { ZoomSelect } from '@/components/react-flow/zoom-select'

import { FlowCanvas } from './flow-canvas'

const defaultNodes = [
  {
    id: '1',
    position: { x: 200, y: 200 },
    data: { label: 'Node' },
  },
]

const meta = {
  title: 'React Flow/ZoomSelect',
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
      <ZoomSelect position="top-left" />
    </FlowCanvas>
  ),
}
