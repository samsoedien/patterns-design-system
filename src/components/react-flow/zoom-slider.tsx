'use client'

import { Panel, type PanelProps, useOptionsStore, useReactFlow, useViewport } from '@xyflow/react'
import { Maximize, Minus, Plus } from 'lucide-react'

import { Button } from '@/components/ui/mira/button'
import { Slider } from '@/components/ui/mira/slider'
import { cn } from '@/lib/utils'

export function ZoomSlider({
  className,
  orientation = 'horizontal',
  ...props
}: Omit<PanelProps, 'children'> & {
  orientation?: 'horizontal' | 'vertical'
}) {
  const { zoom } = useViewport()
  const { zoomTo, zoomIn, zoomOut, fitView } = useReactFlow()
  const minZoom = useOptionsStore((state) => state.minZoom)
  const maxZoom = useOptionsStore((state) => state.maxZoom)

  return (
    <Panel
      className={cn(
        'cuoio:flex cuoio:gap-1 cuoio:rounded-md cuoio:bg-primary-foreground cuoio:p-1 cuoio:text-foreground',
        orientation === 'horizontal' ? 'cuoio:flex-row' : 'cuoio:flex-col',
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          'cuoio:flex cuoio:gap-1',
          orientation === 'horizontal' ? 'cuoio:flex-row' : 'cuoio:flex-col-reverse',
        )}
      >
        <Button variant="ghost" size="icon" onClick={() => zoomOut({ duration: 300 })}>
          <Minus className="cuoio:h-4 cuoio:w-4" />
        </Button>
        <Slider
          className={cn(orientation === 'horizontal' ? 'cuoio:w-[140px]' : 'cuoio:h-[140px]')}
          orientation={orientation}
          value={[zoom]}
          min={minZoom}
          max={maxZoom}
          step={0.01}
          onValueChange={(values) => {
            const next = Array.isArray(values) ? values[0] : values
            if (typeof next === 'number') zoomTo(next)
          }}
        />
        <Button variant="ghost" size="icon" onClick={() => zoomIn({ duration: 300 })}>
          <Plus className="cuoio:h-4 cuoio:w-4" />
        </Button>
      </div>
      <Button
        className={cn(
          'cuoio:text-[10px] cuoio:tabular-nums',
          orientation === 'horizontal'
            ? 'cuoio:w-[140px] cuoio:min-w-10'
            : 'cuoio:h-[28px] cuoio:w-[28px]',
        )}
        variant="ghost"
        onClick={() => zoomTo(1, { duration: 300 })}
      >
        {(100 * zoom).toFixed(0)}%
      </Button>
      <Button variant="ghost" size="icon" onClick={() => fitView({ duration: 300 })}>
        <Maximize className="cuoio:h-4 cuoio:w-4" />
      </Button>
    </Panel>
  )
}
