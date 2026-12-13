import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "volt" | /* LEGACY */ "secondary" | "outline" | "accent" | "success" | "danger";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span className={cn("chip", variant === "volt" && "chip-volt", className)} {...props} />
  );
}

export { Badge };
