// Minimal shadcn/ui Badge component
import * as React from "react";
import { cn } from "../../lib/utils";
export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "destructive";
}
export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(({ className, variant = "default", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
      variant === "destructive"
        ? "border-transparent bg-red-500 text-white"
        : "border-transparent bg-primary text-primary-foreground",
      className
    )}
    {...props}
  />
));
Badge.displayName = "Badge";

