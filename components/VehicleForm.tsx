import type { VehicleRow } from "@/lib/types";
import { deleteVehicle } from "@/app/actions/vehicles";
import { ConfirmSubmitButton } from "./ConfirmSubmitButton";

export function VehicleForm({
  vehicle,
  action,
}: {
  vehicle?: VehicleRow;
  action: (formData: FormData) => Promise<void>;
}) {
  return (
    <div className="flex flex-col gap-4 px-4 py-4">
      <form action={action} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Modelo</span>
          <input
            name="model"
            required
            defaultValue={vehicle?.model ?? ""}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none ring-emerald-500/0 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Ano</span>
          <input
            name="year"
            required
            type="number"
            inputMode="numeric"
            min={1980}
            max={2035}
            defaultValue={vehicle?.year ?? new Date().getFullYear()}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none ring-emerald-500/0 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Preço (R$)</span>
          <input
            name="price"
            required
            type="text"
            inputMode="decimal"
            placeholder="45000"
            defaultValue={vehicle != null ? String(vehicle.price) : ""}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none ring-emerald-500/0 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          />
        </label>
        <button
          type="submit"
          className="mt-2 rounded-2xl bg-emerald-600 py-3.5 text-base font-semibold text-white shadow-sm active:scale-[0.99] dark:bg-emerald-500"
        >
          Salvar
        </button>
      </form>
      {vehicle ? (
        <form action={deleteVehicle.bind(null, vehicle.id)} className="mt-2">
          <ConfirmSubmitButton
            label="Excluir veículo"
            message="Excluir este veículo?"
            className="w-full rounded-2xl border border-red-200 bg-white py-3.5 text-base font-semibold text-red-600 dark:border-red-900/50 dark:bg-slate-950 dark:text-red-400"
          />
        </form>
      ) : null}
    </div>
  );
}
