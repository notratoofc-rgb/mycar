import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { createClient } from "@/lib/supabase/server";
import type { VehicleRow } from "@/lib/types";

export const dynamic = "force-dynamic";

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export default async function VehiclesPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("vehicles").select("*").order("created_at", {
    ascending: false,
  });
  if (error) {
    return (
      <div className="px-4 py-8 text-center text-red-600 dark:text-red-400">
        Erro ao carregar veículos: {error.message}
      </div>
    );
  }
  const vehicles = (data ?? []) as VehicleRow[];

  return (
    <div>
      <PageHeader title="Veículos" action={{ href: "/vehicles/new", label: "Novo" }} />
      <ul className="divide-y divide-slate-200 dark:divide-slate-800">
        {vehicles.length === 0 ? (
          <li className="px-4 py-12 text-center text-slate-600 dark:text-slate-400">
            Nenhum veículo ainda.
          </li>
        ) : (
          vehicles.map((v) => (
            <li key={v.id} className="bg-white dark:bg-slate-950">
              <Link
                href={`/vehicles/${v.id}/edit`}
                className="flex min-h-[56px] items-center px-4 py-3 active:bg-slate-50 dark:active:bg-slate-900"
              >
                <span className="mr-3 text-2xl" aria-hidden>
                  🚗
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-slate-900 dark:text-slate-50">{v.model}</p>
                  <p className="truncate text-sm text-slate-500 dark:text-slate-400">
                    {v.year} · {money.format(Number(v.price))}
                  </p>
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
