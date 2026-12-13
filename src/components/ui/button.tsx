import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "btn [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-[image:var(--volt-gradient)] text-[#111]",
        outline: "btn-outline bg-card text-ink",
        ink: "bg-[#111] text-[#F1F1EA]",
        ghost:
          "border-transparent bg-transparent text-ink shadow-none hover:border-edge hover:shadow-none!",
        /* LEGACY */ secondary: "", accent: "", destructive: "", link: "",
      },
      size: {
        default: "",
        sm: "min-h-11 px-4 py-2 text-sm",
        lg: "min-h-14 px-7 text-lg",
        icon: "size-12 p-0",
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

export { Button, buttonVariants };
