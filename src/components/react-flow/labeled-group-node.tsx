import { type ComponentProps, type ReactNode } from 'react'

import { type NodeProps, Panel, type PanelPosition } from '@xyflow/react'

import { BaseNode } from '@/components/react-flow/base-node'
import { cn } from '@/lib/utils'

/* GROUP NODE Label ------------------------------------------------------- */

export type GroupNodeLabelProps = ComponentProps<'div'>

export function GroupNodeLabel({ children, className, ...props }: GroupNodeLabelProps) {
  return (
    <div className="cuoio:h-full cuoio:w-full" {...props}>
      <div
        className={cn(
          'cuoio:w-fit cuoio:bg-secondary cuoio:p-2 cuoio:text-xs cuoio:text-card-foreground',
          className,
        )}
      >
        {children}
      </div>
    </div>
  )
}

export type GroupNodeProps = Partial<NodeProps> & {
  label?: ReactNode
  position?: PanelPosition
}

/* GROUP NODE -------------------------------------------------------------- */

export function GroupNode({ label, position, ...props }: GroupNodeProps) {
  const getLabelClassName = (position?: PanelPosition) => {
    switch (position) {
      case 'top-left':
        return 'cuoio:rounded-br-sm'
      case 'top-center':
        return 'cuoio:rounded-b-sm'
      case 'top-right':
        return 'cuoio:rounded-bl-sm'
      case 'bottom-left':
        return 'cuoio:rounded-tr-sm'
      case 'bottom-right':
        return 'cuoio:rounded-tl-sm'
      case 'bottom-center':
        return 'cuoio:rounded-t-sm'
      default:
        return 'cuoio:rounded-br-sm'
    }
  }

  return (
    <BaseNode
      className="cuoio:bg-opacity-50 cuoio:h-full cuoio:overflow-hidden cuoio:rounded-sm cuoio:bg-white"
      {...props}
    >
      <Panel className="cuoio:m-0 cuoio:p-0" position={position} style={{ margin: 0, padding: 0 }}>
        {label && <GroupNodeLabel className={getLabelClassName(position)}>{label}</GroupNodeLabel>}
      </Panel>
    </BaseNode>
  )
}
