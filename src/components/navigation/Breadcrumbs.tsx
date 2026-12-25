import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}
export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav className={cn("flex flex-wrap items-center gap-1 text-xs text-text-muted", className)} aria-label="Breadcrumb">
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            {item.href && !last ? (
              <a href={item.href} className="hover:text-text transition-colors">
                {item.label}
              </a>
            ) : (
              <span className="text-text">{item.label}</span>
            )}
            {!last && <ChevronRight className="w-3 h-3 mx-1" />}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
Breadcrumbs.displayName = "Breadcrumbs";
