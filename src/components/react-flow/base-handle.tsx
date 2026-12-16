import type { ComponentProps } from "react";
import { Handle, type HandleProps } from "@xyflow/react";

import { cn } from "@/lib/utils";

export type BaseHandleProps = HandleProps;

export function BaseHandle({
  className,
  children,
  ...props
}: ComponentProps<typeof Handle>) {
  return (
    <Handle
      {...props}
      className={cn(
        "cuoio:dark:border-secondary cuoio:dark:bg-secondary cuoio:h-[11px] cuoio:w-[11px] cuoio:rounded-full cuoio:border cuoio:border-slate-300 cuoio:bg-slate-100 cuoio:transition",
        className,
      )}
    >
      {children}
    </Handle>
  );
}
