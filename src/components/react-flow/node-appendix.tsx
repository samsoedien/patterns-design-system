import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const appendixVariants = cva(
  "cuoio:node-appendix cuoio:absolute cuoio:flex cuoio:w-full cuoio:flex-col cuoio:items-center cuoio:rounded-md cuoio:border cuoio:bg-card cuoio:p-1 cuoio:text-card-foreground",
  {
    variants: {
      position: {
        top: "cuoio:-translate-y-full cuoio:-my-1",
        bottom: "cuoio:top-full cuoio:my-1",
        left: "cuoio:-start-full cuoio:-mx-1",
        right: "cuoio:start-full cuoio:mx-1",
      },
    },
    defaultVariants: {
      position: "top",
    },
  },
);

export interface NodeAppendixProps
  extends ComponentProps<"div">, VariantProps<typeof appendixVariants> {
  className?: string;
  position?: "top" | "bottom" | "left" | "right";
}

export function NodeAppendix({
  children,
  className,
  position,
  ...props
}: NodeAppendixProps) {
  return (
    <div className={cn(appendixVariants({ position }), className)} {...props}>
      {children}
    </div>
  );
}
