import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const iconButtonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-accent text-accent-soft hover:bg-accent-hover",
        outline: "border border-border bg-transparent text-text hover:bg-accent-soft hover:text-accent",
        ghost: "hover:bg-accent-soft hover:text-accent",
      },
      size: {
        default: "h-10 w-10",
        sm: "h-9 w-9",
        lg: "h-11 w-11",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(({ className, variant, size, ...props }, ref) => {
  return (
    <button
      className={cn(iconButtonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  );
});
IconButton.displayName = "IconButton";

export { iconButtonVariants, IconButton };
