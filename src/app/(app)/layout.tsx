import { redirect } from "next/navigation";
import { getAuthUser } from "@/lib/auth";
import { AppShell } from "@/components/app/AppShell";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getAuthUser();
  if (!user) {
    redirect("/login");
  }

  return (
    <AppShell userId={user.id} initial={(user.firstName || user.username).charAt(0)}>
      {children}
    </AppShell>
  );
}
