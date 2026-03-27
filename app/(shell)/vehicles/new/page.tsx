import { createVehicle } from "@/app/actions/vehicles";
import { PageHeader } from "@/components/PageHeader";
import { VehicleForm } from "@/components/VehicleForm";

export default function NewVehiclePage() {
  return (
    <div>
      <PageHeader title="Novo veículo" />
      <VehicleForm action={createVehicle} />
    </div>
  );
}
