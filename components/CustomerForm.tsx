import type { CustomerRow } from "@/lib/types";
import { deleteCustomer } from "@/app/actions/customers";
import { ConfirmSubmitButton } from "./ConfirmSubmitButton";

function toInputDate(d: string | null | undefined): string {
  if (!d) return "";
  return d.length >= 10 ? d.slice(0, 10) : "";
}

export function CustomerForm({
  customer,
  action,
}: {
  customer?: CustomerRow;
  action: (formData: FormData) => Promise<void>;
}) {
  return (
    <div className="flex flex-col gap-4 px-4 py-4">
      <form action={action} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Nome</span>
          <input
            name="name"
            required
            defaultValue={customer?.name ?? ""}
            autoComplete="name"
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none ring-emerald-500/0 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Telefone</span>
          <input
            name="phone"
            required
            type="tel"
            inputMode="tel"
            placeholder="11999999999"
            defaultValue={customer?.phone ?? ""}
            autoComplete="tel"
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none ring-emerald-500/0 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Aniversário
          </span>
          <input
            name="birthday"
            type="date"
            defaultValue={toInputDate(customer?.birthday ?? null)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none ring-emerald-500/0 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Data da compra do carro
          </span>
          <input
            name="carPurchaseDate"
            type="date"
            defaultValue={toInputDate(customer?.car_purchase_date ?? null)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none ring-emerald-500/0 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Retorno (lembrete)
          </span>
          <input
            name="followUpDate"
            type="date"
            defaultValue={toInputDate(customer?.follow_up_date ?? null)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none ring-emerald-500/0 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          />
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Aparece em &quot;Hoje&quot; nesta data.
          </span>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Observações</span>
          <textarea
            name="notes"
            rows={3}
            defaultValue={customer?.notes ?? ""}
            className="resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none ring-emerald-500/0 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          />
        </label>
        <button
          type="submit"
          className="mt-2 rounded-2xl bg-emerald-600 py-3.5 text-base font-semibold text-white shadow-sm active:scale-[0.99] dark:bg-emerald-500"
        >
          Salvar
        </button>
      </form>
      {customer ? (
        <form action={deleteCustomer.bind(null, customer.id)} className="mt-2">
          <ConfirmSubmitButton
            label="Excluir cliente"
            message="Excluir este cliente?"
            className="w-full rounded-2xl border border-red-200 bg-white py-3.5 text-base font-semibold text-red-600 dark:border-red-900/50 dark:bg-slate-950 dark:text-red-400"
          />
        </form>
      ) : null}
    </div>
  );
}
