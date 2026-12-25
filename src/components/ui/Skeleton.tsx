import * as React from "react";
import { cn } from "@/lib/utils";

export interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
}
export function Skeleton({ className, width, height }: SkeletonProps) {
  return (
    <span
      className={cn(
        "inline-block animate-pulse rounded-md bg-surface",
        className
      )}
      style={{
        width: typeof width === "number" ? `${width}px` : width,
        height: typeof height === "number" ? `${height}px` : height,
      }}
    />
  );
}
Skeleton.displayName = "Skeleton";

export interface SkeletonTextProps {
  lines?: number;
  className?: string;
}
export function SkeletonText({ lines = 3, className }: SkeletonTextProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} width={i === lines - 1 ? "60%" : "100%"} height="1em" />
      ))}
    </div>
  );
}
SkeletonText.displayName = "SkeletonText";

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}
export function EmptyState({ title, description, action, icon, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-20 text-center", className)}>
      {icon && <div className="mb-4 opacity-50">{icon}</div>}
      <h3 className="text-lg font-semibold text-text">{title}</h3>
      {description && <p className="mt-2 text-sm text-text-muted">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
EmptyState.displayName = "EmptyState";

export interface DropdownProps {
  triggerLabel: string;
  items: { label: string; onClick: () => void }[];
  className?: string;
}
export function Dropdown({ triggerLabel, items, className }: DropdownProps) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-sm font-medium text-text"
      >
        {triggerLabel}
      </button>
      {open && (
        <div className={cn("absolute z-50 mt-2 w-48 rounded-lg border border-border bg-card shadow-lg py-2", className)}>
          {items.map((item, i) => (
            <button
              key={i}
              onClick={() => { item.onClick(); setOpen(false); }}
              className="flex w-full items-center gap-2 px-3 py-2 text-sm text-text hover:bg-accent-soft hover:text-accent transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
Dropdown.displayName = "Dropdown";
