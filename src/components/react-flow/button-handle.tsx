import { type HandleProps, Position } from '@xyflow/react'

import { BaseHandle } from '@/components/react-flow/base-handle'

const wrapperClassNames: Record<Position, string> = {
  [Position.Top]:
    'cuoio:flex-col-reverse cuoio:left-1/2 cuoio:-translate-y-full cuoio:-translate-x-1/2',
  [Position.Bottom]:
    'cuoio:flex-col cuoio:left-1/2 cuoio:translate-y-[10px] cuoio:-translate-x-1/2',
  [Position.Left]:
    'cuoio:flex-row-reverse cuoio:top-1/2 cuoio:-translate-x-full cuoio:-translate-y-1/2',
  [Position.Right]: 'cuoio:top-1/2 cuoio:-translate-y-1/2 cuoio:translate-x-[10px]',
}

export function ButtonHandle({
  showButton = true,
  position = Position.Bottom,
  children,
  ...props
}: HandleProps & { showButton?: boolean }) {
  const wrapperClassName = wrapperClassNames[position || Position.Bottom]
  const vertical = position === Position.Top || position === Position.Bottom

  return (
    <BaseHandle position={position} id={props.id} {...props}>
      {showButton && (
        <div
          className={`cuoio:absolute cuoio:flex cuoio:items-center ${wrapperClassName} cuoio:pointer-events-none`}
        >
          <div
            className={`cuoio:bg-gray-300 ${vertical ? 'cuoio:h-10 cuoio:w-px' : 'cuoio:h-px cuoio:w-10'}`}
          />
          <div className="cuoio:nodrag cuoio:nopan cuoio:pointer-events-auto">{children}</div>
        </div>
      )}
    </BaseHandle>
  )
}
