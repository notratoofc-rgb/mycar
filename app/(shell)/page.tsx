import { WhatsAppButton } from "@/components/WhatsAppButton";
import { createClient } from "@/lib/supabase/server";
import { buildTodayItems } from "@/lib/today";
import type { CustomerRow } from "@/lib/types";

export const dynamic = "force-dynamic";

function iconFor(type: string) {
  if (type === "birthday") return "🎂";
  if (type === "purchase_anniversary") return "🚗";
  return "⏰";
}

export default async function TodayPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("customers").select("*").order("name");
  if (error) {
    return (
      <div className="px-4 py-8 text-center text-red-600 dark:text-red-400">
        Erro ao carregar clientes: {error.message}
      </div>
    );
  }
  const customers = (data ?? []) as CustomerRow[];
  const items = buildTodayItems(customers);

  return (
    <div>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto max-w-lg px-4 py-4">
          <p className="text-xs font-medium uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
            Hoje
          </p>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
            Quem contatar
          </h1>
        </div>
      </header>
      <ul className="divide-y divide-slate-200 dark:divide-slate-800">
        {items.length === 0 ? (
          <li className="px-4 py-12 text-center">
            <p className="text-slate-600 dark:text-slate-400">
              Nada para hoje. Cadastre clientes com aniversário, data da compra ou lembrete.
            </p>
          </li>
        ) : (
          items.map((item) => (
            <li key={item.key} className="bg-white px-4 py-4 dark:bg-slate-950">
              <div className="flex items-start gap-3">
                <span className="text-2xl leading-none" aria-hidden>
                  {iconFor(item.type)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-semibold text-slate-900 dark:text-slate-50">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">{item.reason}</p>
                  <div className="mt-3">
                    <WhatsAppButton phone={item.phone} message={item.message} />
                  </div>
                </div>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
