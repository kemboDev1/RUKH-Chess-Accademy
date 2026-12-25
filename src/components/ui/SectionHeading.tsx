import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  titleClassName?: string;
}
export function SectionHeading({ title, subtitle, className, titleClassName }: SectionHeadingProps) {
  return (
    <div className={cn("text-center max-w-3xl mx-auto mb-16", className)}>
      <h2 className={cn("text-3xl md:text-4xl font-bold heading tracking-tight", titleClassName)}>
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg text-text-muted">{subtitle}</p>}
    </div>
  );
}
SectionHeading.displayName = "SectionHeading";

export interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}
export function SectionContainer({ children, className, padding = "lg" }: SectionContainerProps) {
  const pad = { none: "py-0", sm: "py-12", md: "py-16", lg: "py-20" }[padding];
  return <div className={cn(pad, className)}>{children}</div>;
}
SectionContainer.displayName = "SectionContainer";
