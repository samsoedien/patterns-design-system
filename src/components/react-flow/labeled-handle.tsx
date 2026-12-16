import { type ComponentProps } from 'react'

import { type HandleProps } from '@xyflow/react'

import { BaseHandle } from '@/components/react-flow/base-handle'
import { cn } from '@/lib/utils'

const flexDirections = {
  top: 'flex-col',
  right: 'flex-row-reverse justify-end',
  bottom: 'flex-col-reverse justify-end',
  left: 'flex-row',
}

export function LabeledHandle({
  className,
  labelClassName,
  handleClassName,
  title,
  position,
  ...props
}: HandleProps &
  ComponentProps<'div'> & {
    title: string
    handleClassName?: string
    labelClassName?: string
  }) {
  const { ref, ...handleProps } = props

  return (
    <div
      title={title}
      className={cn(
        'cuoio:relative cuoio:flex cuoio:items-center',
        flexDirections[position],
        className,
      )}
      ref={ref}
    >
      <BaseHandle position={position} className={handleClassName} {...handleProps} />
      <label className={cn('cuoio:px-3 cuoio:text-foreground', labelClassName)}>{title}</label>
    </div>
  )
}
