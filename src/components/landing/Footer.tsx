import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#171717] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <Link
              href="/"
              className="flex items-center gap-2 font-heading text-base font-bold tracking-tight text-white"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white text-xs font-bold text-[#171717]">
                F
              </span>
              <span>FitFusion</span>
            </Link>
            <p className="max-w-xs text-xs leading-relaxed text-[#A3A3A3]">
              A calm, structured fitness companion for workouts, nutrition,
              recovery, and measurable progress.
            </p>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
              Product
            </p>
            <ul className="space-y-2 text-sm text-[#D4D4D4]">
              <li>
                <Link href="/#features" className="hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#programs" className="hover:text-white transition-colors">
                  Training Programs
                </Link>
              </li>
              <li>
                <Link href="/#nutrition" className="hover:text-white transition-colors">
                  Nutrition Tracking
                </Link>
              </li>
              <li>
                <Link href="/#progress" className="hover:text-white transition-colors">
                  Progress Analytics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
              Company
            </p>
            <ul className="space-y-2 text-sm text-[#D4D4D4]">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About FitFusion
                </Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-white transition-colors">
                  Program Library
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-white transition-colors">
                  Platform Overview
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
              Support & Legal
            </p>
            <ul className="space-y-2 text-sm text-[#D4D4D4]">
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#858585] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} FitFusion. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
