import * as React from "react";
import { cn } from "@/lib/utils";

/** Wraps its control, so every field is labelled without needing ids. */
function Field({
  label,
  hint,
  className,
  children,
}: {
  label: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block space-y-1.5", className)}>
      <span className="label-mono block text-muted">{label}</span>
      {children}
      {hint && <span className="block text-sm text-muted">{hint}</span>}
    </label>
  );
}

export { Field };

/* LEGACY: removed once the old pages are gone. */
export const Label = (p: React.ComponentProps<"label">) => <label {...p} />;
