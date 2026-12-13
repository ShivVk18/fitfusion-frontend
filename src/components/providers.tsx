"use client";

import { ThemeProvider } from "next-themes";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "var(--card)",
            color: "var(--ink)",
            border: "2px solid var(--edge)",
            borderRadius: "12px",
            boxShadow: "4px 4px 0 var(--edge)",
            fontFamily: "var(--font-sans)",
            fontSize: "14px",
            fontWeight: 700,
          },
        }}
      />
    </ThemeProvider>
  );
}
