import { ThemeToggle } from "@/components/ui/theme-toggle";

export function PageHeader({
  title,
  text,
  children,
}: {
  title: string;
  text?: string;
  /** Buttons or links on the right. */
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-5">
      <div>
        <h1 className="text-[32px] sm:text-[40px]">{title}</h1>
        {text && <p className="mt-2 max-w-[60ch] text-lg text-muted">{text}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {children}
        <ThemeToggle />
      </div>
    </div>
  );
}
