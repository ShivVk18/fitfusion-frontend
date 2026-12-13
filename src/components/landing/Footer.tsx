import Link from "next/link";
import { contactEmail } from "@/lib/site";

const link = "inline-flex min-h-11 items-center px-3 underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="mx-auto mt-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 pb-8 text-[15px] text-muted sm:px-8">
      <p>© {new Date().getFullYear()} FitFusion</p>
      <nav aria-label="Footer" className="-mx-3 flex flex-wrap">
        <Link href="/privacy" className={link}>Privacy</Link>
        <Link href="/terms" className={link}>Terms</Link>
        {contactEmail && <a href={`mailto:${contactEmail}`} className={link}>Contact</a>}
        <Link href="/login" className={link}>Log in</Link>
      </nav>
    </footer>
  );
}
