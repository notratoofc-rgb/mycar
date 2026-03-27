import Link from "next/link";

export function PageHeader({
  title,
  action,
}: {
  title: string;
  action?: { href: string; label: string };
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3 px-4 py-3">
        <h1 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          {title}
        </h1>
        {action ? (
          <Link
            href={action.href}
            className="shrink-0 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm active:scale-[0.99] dark:bg-emerald-500"
          >
            {action.label}
          </Link>
        ) : null}
      </div>
    </header>
  );
}
