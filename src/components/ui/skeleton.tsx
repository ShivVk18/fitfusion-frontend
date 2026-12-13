import { cn } from "@/lib/utils";

function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("animate-pulse rounded-card border-2 border-edge bg-soft", className)}
    />
  );
}

export { Skeleton };
