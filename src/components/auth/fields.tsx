"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, type LucideIcon } from "lucide-react";
import * as m from "motion/react-m";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/** An input with an icon inside its left edge. The icon turns olive while the field has focus. */
export function IconInput({
  icon: Icon,
  className,
  children,
  ...props
}: React.ComponentProps<"input"> & { icon: LucideIcon; children?: React.ReactNode }) {
  return (
    <span className="group/field relative block">
      <Icon
        aria-hidden
        strokeWidth={1.7}
        className="pointer-events-none absolute top-1/2 left-4.5 size-5 -translate-y-1/2 text-muted transition-colors group-focus-within/field:text-olive"
      />
      <Input className={cn("auth-field pl-12", className)} {...props} />
      {children}
    </span>
  );
}

/** Password field with a show/hide button. `onValue` lets the sign-up form rate the password. */
export function PasswordInput({
  onValue,
  ...props
}: React.ComponentProps<"input"> & { onValue?: (value: string) => void }) {
  const [shown, setShown] = useState(false);
  return (
    <IconInput
      icon={Lock}
      type={shown ? "text" : "password"}
      className="pr-14"
      onChange={(e) => onValue?.(e.target.value)}
      {...props}
    >
      <button
        type="button"
        aria-label={shown ? "Hide password" : "Show password"}
        aria-pressed={shown}
        onClick={() => setShown(!shown)}
        className="absolute top-1/2 right-1.5 grid size-11 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-ink"
      >
        {shown ? <EyeOff aria-hidden className="size-5" strokeWidth={1.7} /> : <Eye aria-hidden className="size-5" strokeWidth={1.7} />}
      </button>
    </IconInput>
  );
}

const LEVELS = ["Too short", "Okay", "Good", "Strong"];

/** Four blocks that fill as the password gets longer and more mixed. */
export function StrengthMeter({ password }: { password: string }) {
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(password)).length;
  const score = password.length < 6 ? (password ? 1 : 0) : Math.min(4, 1 + (password.length >= 10 ? 1 : 0) + (kinds >= 2 ? 1 : 0) + (kinds >= 3 ? 1 : 0));
  return (
    <span className="mt-3 flex items-center gap-4 px-1">
      <span aria-hidden className="flex flex-1 gap-1.5">
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-line">
            <m.span
              className={cn("absolute inset-0 origin-left rounded-full", score >= 4 ? "bg-olive" : score >= 2 ? "bg-lime" : "bg-muted")}
              initial={false}
              animate={{ scaleX: score >= i ? 1 : 0 }}
              transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            />
          </span>
        ))}
      </span>
      <span aria-live="polite" className="w-[72px] shrink-0 text-right text-sm leading-none whitespace-nowrap text-muted">
        {password ? LEVELS[score - 1] : "Strength"}
      </span>
    </span>
  );
}

/** A friendly error box that slides in under the fields. */
export function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <m.p
      role="alert"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[18px] border border-line bg-chip px-4.5 py-3.5 font-semibold"
    >
      {message}
    </m.p>
  );
}
