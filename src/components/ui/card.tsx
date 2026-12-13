import * as React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLElement> {
  tone?: "card" | "sky" | "night" | "dashed";
  as?: "div" | "section" | "article" | "li";
}

const TONES = {
  card: "",
  sky: "surface-sky",
  night: "surface-night",
  /** For things that are not built yet. */
  dashed: "card-dashed",
};

function Card({ className, tone = "card", as: Tag = "div", ...props }: CardProps) {
  return <Tag className={cn("card", TONES[tone], className)} {...props} />;
}

function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn("text-2xl", className)} {...props} />;
}

export { Card, CardTitle };
