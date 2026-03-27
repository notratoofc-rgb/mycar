import { notFound } from "next/navigation";
import { updateVehicle } from "@/app/actions/vehicles";
import { PageHeader } from "@/components/PageHeader";
import { VehicleForm } from "@/components/VehicleForm";
import { createClient } from "@/lib/supabase/server";
import type { VehicleRow } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function EditVehiclePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) notFound();

  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !data) notFound();
  const vehicle = data as VehicleRow;

  return (
    <div>
      <PageHeader title="Editar veículo" />
      <VehicleForm action={updateVehicle.bind(null, vehicle.id)} vehicle={vehicle} />
    </div>
  );
}
