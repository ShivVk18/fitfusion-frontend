import * as React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLElement> {
  tone?: "card" | "volt" | "dashed";
  as?: "div" | "section" | "article" | "li";
}

/** `tone="volt"` is for one feature card per section; `dashed` is for things not built yet. */
function Card({ className, tone = "card", as: Tag = "div", ...props }: CardProps) {
  return (
    <Tag
      className={cn(
        tone === "dashed" ? "card-dashed" : "card-hard",
        tone === "volt" && "surface-volt",
        "p-5 sm:p-6",
        className
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn("text-2xl", className)} {...props} />;
}

export { Card, CardTitle };

/* LEGACY: removed once the old pages are gone. */
const Pass = ({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) => <div className={className} {...p} />;
export { Pass as CardHeader, Pass as CardContent, Pass as CardDescription, Pass as CardFooter };
