import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { createClient } from "@/lib/supabase/server";
import type { CustomerRow } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function CustomersPage() {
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

  return (
    <div>
      <PageHeader title="Clientes" action={{ href: "/customers/new", label: "Novo" }} />
      <ul className="divide-y divide-slate-200 dark:divide-slate-800">
        {customers.length === 0 ? (
          <li className="px-4 py-12 text-center text-slate-600 dark:text-slate-400">
            Nenhum cliente ainda.
          </li>
        ) : (
          customers.map((c) => (
            <li key={c.id} className="bg-white dark:bg-slate-950">
              <Link
                href={`/customers/${c.id}/edit`}
                className="flex min-h-[56px] items-center px-4 py-3 active:bg-slate-50 dark:active:bg-slate-900"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-slate-900 dark:text-slate-50">{c.name}</p>
                  <p className="truncate text-sm text-slate-500 dark:text-slate-400">{c.phone}</p>
                </div>
                <span className="text-slate-400" aria-hidden>
                  ›
                </span>
              </Link>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
