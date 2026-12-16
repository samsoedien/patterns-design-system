import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function BaseNode({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "cuoio:bg-card cuoio:text-card-foreground cuoio:relative cuoio:rounded-md cuoio:border",
        "cuoio:hover:ring-1",
        // React Flow displays node elements inside of a `NodeWrapper`
        // component, which compiles down to a div with the class
        // `react-flow__node`. When a node is selected, the class `selected` is
        // added to the `react-flow__node` element. This allows us to style the
        // node when it is selected.
        "cuoio:in-[.selected]:border-muted-foreground",
        "cuoio:in-[.selected]:shadow-lg",
        className,
      )}
      tabIndex={0}
      {...props}
    />
  );
}

/**
 * A container for a consistent header layout intended to be used inside the
 * `<BaseNode />` component.
 */
export function BaseNodeHeader({
  className,
  ...props
}: ComponentProps<"header">) {
  return (
    <header
      {...props}
      className={cn(
        "cuoio:mx-0 cuoio:my-0 cuoio:-mb-1 cuoio:flex cuoio:flex-row cuoio:items-center cuoio:justify-between cuoio:gap-2 cuoio:px-3 cuoio:py-2",
        // Remove or modify these classes if you modify the padding in the
        // `<BaseNode />` component.
        className,
      )}
    />
  );
}

/**
 * The title text for the node. To maintain a native application feel, the title
 * text is not selectable.
 */
export function BaseNodeHeaderTitle({
  className,
  ...props
}: ComponentProps<"h3">) {
  return (
    <h3
      data-slot="base-node-title"
      className={cn("cuoio:user-select-none cuoio:flex-1 cuoio:font-semibold", className)}
      {...props}
    />
  );
}

export function BaseNodeContent({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      data-slot="base-node-content"
      className={cn("cuoio:flex cuoio:flex-col cuoio:gap-y-2 cuoio:p-3", className)}
      {...props}
    />
  );
}

export function BaseNodeFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="base-node-footer"
      className={cn(
        "cuoio:flex cuoio:flex-col cuoio:items-center cuoio:gap-y-2 cuoio:border-t cuoio:px-3 cuoio:pb-3 cuoio:pt-2",
        className,
      )}
      {...props}
    />
  );
}
