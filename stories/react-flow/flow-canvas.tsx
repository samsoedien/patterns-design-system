import { type ComponentProps } from 'react'

import { Background, ReactFlow } from '@xyflow/react'

import '@xyflow/react/dist/style.css'

export function FlowCanvas({ children, ...props }: ComponentProps<typeof ReactFlow>) {
  return (
    <div className="cuoio:h-[520px] cuoio:w-[720px]">
      <ReactFlow fitView {...props}>
        <Background />
        {children}
      </ReactFlow>
    </div>
  )
}
