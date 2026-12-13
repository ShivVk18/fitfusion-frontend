import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "lime" | "glass";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "pill",
        variant === "lime" && "pill-lime",
        variant === "glass" && "pill-glass",
        className
      )}
      {...props}
    />
  );
}

export { Badge };
