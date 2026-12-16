import { type ReactNode } from "react";
import { LoaderCircle } from "lucide-react";

import { cn } from "@/lib/utils";

export type NodeStatus = "loading" | "success" | "error" | "initial";

export type NodeStatusVariant = "overlay" | "border";

export type NodeStatusIndicatorProps = {
  status?: NodeStatus;
  variant?: NodeStatusVariant;
  children: ReactNode;
};

export const SpinnerLoadingIndicator = ({
  children,
}: {
  children: ReactNode;
}) => {
  return (
    <div className="cuoio:relative">
      <StatusBorder className="cuoio:border-blue-700/40">{children}</StatusBorder>

      <div className="cuoio:bg-background/50 cuoio:backdrop-blur-xs cuoio:absolute cuoio:inset-0 cuoio:z-50 cuoio:rounded-[9px]" />
      <div className="cuoio:absolute cuoio:inset-0 cuoio:z-50">
        <span className="cuoio:absolute cuoio:start-[calc(50%-1.25rem)] cuoio:top-[calc(50%-1.25rem)] cuoio:inline-block cuoio:h-10 cuoio:w-10 cuoio:animate-ping cuoio:rounded-full cuoio:bg-blue-700/20" />

        <LoaderCircle className="cuoio:absolute cuoio:start-[calc(50%-0.75rem)] cuoio:top-[calc(50%-0.75rem)] cuoio:size-6 cuoio:animate-spin cuoio:text-blue-700" />
      </div>
    </div>
  );
};

export const BorderLoadingIndicator = ({
  children,
}: {
  children: ReactNode;
}) => {
  return (
    <>
      <div className="cuoio:absolute cuoio:-start-px cuoio:-top-px cuoio:h-[calc(100%+2px)] cuoio:w-[calc(100%+2px)]">
        <style>
          {`
        @keyframes spin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        .spinner {
          animation: spin 2s linear infinite;
          position: absolute;
          left: 50%;
          top: 50%;
          width: 140%;
          aspect-ratio: 1;
          transform-origin: center;
        }
      `}
        </style>
        <div className="cuoio:absolute cuoio:inset-0 cuoio:overflow-hidden cuoio:rounded-[9px]">
          <div className="cuoio:spinner cuoio:rounded-full cuoio:bg-[conic-gradient(from_0deg_at_50%_50%,rgb(42,67,233)_0deg,rgba(42,138,246,0)_360deg)]" />
        </div>
      </div>
      {children}
    </>
  );
};

const StatusBorder = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <>
      <div
        className={cn(
          "cuoio:absolute cuoio:-start-px cuoio:-top-px cuoio:h-[calc(100%+2px)] cuoio:w-[calc(100%+2px)] cuoio:rounded-[9px] cuoio:border-2",
          className,
        )}
      />
      {children}
    </>
  );
};

export const NodeStatusIndicator = ({
  status,
  variant = "border",
  children,
}: NodeStatusIndicatorProps) => {
  switch (status) {
    case "loading":
      switch (variant) {
        case "overlay":
          return <SpinnerLoadingIndicator>{children}</SpinnerLoadingIndicator>;
        case "border":
          return <BorderLoadingIndicator>{children}</BorderLoadingIndicator>;
        default:
          return <>{children}</>;
      }
    case "success":
      return (
        <StatusBorder className="cuoio:border-emerald-600">{children}</StatusBorder>
      );
    case "error":
      return <StatusBorder className="cuoio:border-red-400">{children}</StatusBorder>;
    default:
      return <>{children}</>;
  }
};
