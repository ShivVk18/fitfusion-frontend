import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "btn [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-[var(--black-edge)] bg-night text-white",
        lime: "bg-lime text-night",
        outline: "border-line bg-card text-ink hover:bg-chip",
        ghost: "bg-transparent text-ink hover:bg-chip",
      },
      size: {
        default: "",
        sm: "min-h-11 px-5 py-2 text-[15px]",
        icon: "size-12 min-h-0 shrink-0 p-0",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

/** The white circle with an arrow at the end of a black pill. Use with `pr-2`. */
function ArrowDot({ up = false }: { up?: boolean }) {
  const Icon = up ? ArrowUpRight : ArrowRight;
  return (
    <span aria-hidden className="ml-1 grid size-9 shrink-0 place-items-center rounded-full bg-white text-night">
      <Icon strokeWidth={1.8} />
    </span>
  );
}

export { ArrowDot, Button, buttonVariants };
