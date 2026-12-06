import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[#171917] text-white",
        secondary: "border-transparent bg-[#F0F1EC] text-[#777A73]",
        outline: "border-[#E8E9E3] bg-white text-[#777A73]",
        accent: "border-transparent bg-[#EEF6D0] text-[#171917]",
        success: "border-transparent bg-[#29C77A]/12 text-[#188651]",
        danger: "border-transparent bg-[#E45C5C]/12 text-[#b93838]",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
