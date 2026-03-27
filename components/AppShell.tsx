"use client";

import { usePathname } from "next/navigation";
import { BottomNav } from "./BottomNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-dvh flex-col bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto w-full max-w-lg flex-1 pb-28">{children}</div>
      <BottomNav pathname={pathname} />
    </div>
  );
}
