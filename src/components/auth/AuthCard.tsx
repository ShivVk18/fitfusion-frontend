import { Card } from "@/components/ui/card";

/** The shared frame for the auth forms: one clean card, with the switch link under a divider. */
export function AuthCard({
  title,
  text,
  children,
  footer,
}: {
  title: string;
  text: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <Card className="auth-card hover:translate-none sm:p-9">
      <h1 className="text-[38px] leading-[1.1]">{title}</h1>
      <p className="mt-2 text-muted">{text}</p>
      {children}
      <div className="mt-7 border-t border-line pt-5 text-center text-muted">{footer}</div>
    </Card>
  );
}
