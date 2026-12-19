import { memo } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { type Edge, Position } from '@xyflow/react'

import {
  DatabaseSchemaNode,
  DatabaseSchemaNodeBody,
  DatabaseSchemaNodeHeader,
  DatabaseSchemaTableCell,
  DatabaseSchemaTableRow,
} from '@/components/react-flow/database-schema-node'
import { LabeledHandle } from '@/components/react-flow/labeled-handle'

import { FlowCanvas } from './flow-canvas'

export type DatabaseSchemaNodeData = {
  data: {
    label: string
    schema: { title: string; type: string }[]
  }
}

const DatabaseSchemaDemo = memo(({ data }: DatabaseSchemaNodeData) => {
  return (
    <DatabaseSchemaNode className="cuoio:p-0">
      <DatabaseSchemaNodeHeader>{data.label}</DatabaseSchemaNodeHeader>
      <DatabaseSchemaNodeBody>
        {data.schema.map((entry) => (
          <DatabaseSchemaTableRow key={entry.title}>
            <DatabaseSchemaTableCell className="cuoio:pr-6 cuoio:pl-0 cuoio:font-light">
              <LabeledHandle
                id={entry.title}
                title={entry.title}
                type="target"
                position={Position.Left}
              />
            </DatabaseSchemaTableCell>
            <DatabaseSchemaTableCell className="cuoio:pr-0 cuoio:font-thin">
              <LabeledHandle
                id={entry.title}
                title={entry.type}
                type="source"
                position={Position.Right}
                className="cuoio:p-0"
                handleClassName="cuoio:p-0"
                labelClassName="cuoio:w-full cuoio:p-0 cuoio:pr-3 cuoio:text-right"
              />
            </DatabaseSchemaTableCell>
          </DatabaseSchemaTableRow>
        ))}
      </DatabaseSchemaNodeBody>
    </DatabaseSchemaNode>
  )
})

DatabaseSchemaDemo.displayName = 'DatabaseSchemaDemo'

const nodeTypes = {
  databaseSchema: DatabaseSchemaDemo,
}

const defaultNodes = [
  {
    id: '1',
    position: { x: 0, y: 0 },
    type: 'databaseSchema',
    data: {
      label: 'Products',
      schema: [
        { title: 'id', type: 'uuid' },
        { title: 'name', type: 'varchar' },
        { title: 'description', type: 'varchar' },
        { title: 'warehouse_id', type: 'uuid' },
        { title: 'supplier_id', type: 'uuid' },
        { title: 'price', type: 'money' },
        { title: 'quantity', type: 'int4' },
      ],
    },
  },
  {
    id: '2',
    position: { x: 350, y: -100 },
    type: 'databaseSchema',
    data: {
      label: 'Warehouses',
      schema: [
        { title: 'id', type: 'uuid' },
        { title: 'name', type: 'varchar' },
        { title: 'address', type: 'varchar' },
        { title: 'capacity', type: 'int4' },
      ],
    },
  },
  {
    id: '3',
    position: { x: 350, y: 200 },
    type: 'databaseSchema',
    data: {
      label: 'Suppliers',
      schema: [
        { title: 'id', type: 'uuid' },
        { title: 'name', type: 'varchar' },
        { title: 'description', type: 'varchar' },
        { title: 'country', type: 'varchar' },
      ],
    },
  },
]

const defaultEdges: Edge[] = [
  {
    id: 'products-warehouses',
    source: '1',
    target: '2',
    sourceHandle: 'warehouse_id',
    targetHandle: 'id',
  },
  {
    id: 'products-suppliers',
    source: '1',
    target: '3',
    sourceHandle: 'supplier_id',
    targetHandle: 'id',
  },
]

const meta = {
  title: 'React Flow/DatabaseSchemaNode',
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
