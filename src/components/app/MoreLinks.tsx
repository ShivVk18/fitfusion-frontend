"use client";

import Link from "next/link";
import { Bell, CircleHelp, LogOut } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useLogOut } from "@/hooks/useLogOut";

/** On small screens the top bar has no room for these, so they live in Settings. */
export function MoreLinks() {
  const { leaving, logOut } = useLogOut();
  return (
    <div className="mt-8 flex flex-wrap gap-3 bento:hidden">
      <Link href="/reminders" className={buttonVariants({ variant: "outline" })}>
        <Bell aria-hidden /> Reminders
      </Link>
      <Link href="/#faq" className={buttonVariants({ variant: "outline" })}>
        <CircleHelp aria-hidden /> Help
      </Link>
      <Button variant="outline" disabled={leaving} onClick={logOut}>
        <LogOut aria-hidden /> Log out
      </Button>
    </div>
  );
}
