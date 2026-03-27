import { AppShell } from "@/components/AppShell";
import { LogoutButton } from "@/components/LogoutButton";

export default function ShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell>
      <div className="flex items-center justify-end border-b border-slate-200 bg-white/90 px-4 py-2 dark:border-slate-800 dark:bg-slate-950/90">
        <LogoutButton />
      </div>
      {children}
    </AppShell>
  );
}
