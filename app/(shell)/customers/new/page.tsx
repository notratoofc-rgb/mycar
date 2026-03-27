import { createCustomer } from "@/app/actions/customers";
import { CustomerForm } from "@/components/CustomerForm";
import { PageHeader } from "@/components/PageHeader";

export default function NewCustomerPage() {
  return (
    <div>
      <PageHeader title="Novo cliente" />
      <CustomerForm action={createCustomer} />
    </div>
  );
}
