"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function parseOptionalDate(value: FormDataEntryValue | null): string | null {
  if (!value || typeof value !== "string") return null;
  const t = value.trim();
  return t.length ? t : null;
}

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return { supabase, user };
}

export async function createCustomer(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  if (!name || !phone) {
    throw new Error("Nome e telefone são obrigatórios.");
  }
  const { supabase, user } = await requireUser();
  const notesRaw = String(formData.get("notes") ?? "").trim();

  const { error } = await supabase.from("customers").insert({
    user_id: user.id,
    name,
    phone,
    birthday: parseOptionalDate(formData.get("birthday")),
    car_purchase_date: parseOptionalDate(formData.get("carPurchaseDate")),
    notes: notesRaw.length ? notesRaw : null,
    follow_up_date: parseOptionalDate(formData.get("followUpDate")),
  });

  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/customers");
  redirect("/customers");
}

export async function updateCustomer(id: string, formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  if (!name || !phone) {
    throw new Error("Nome e telefone são obrigatórios.");
  }
  const { supabase, user } = await requireUser();
  const notesRaw = String(formData.get("notes") ?? "").trim();

  const { error } = await supabase
    .from("customers")
    .update({
      name,
      phone,
      birthday: parseOptionalDate(formData.get("birthday")),
      car_purchase_date: parseOptionalDate(formData.get("carPurchaseDate")),
      notes: notesRaw.length ? notesRaw : null,
      follow_up_date: parseOptionalDate(formData.get("followUpDate")),
    })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/customers");
  redirect("/customers");
}

export async function deleteCustomer(id: string) {
  const { supabase, user } = await requireUser();
  const { error } = await supabase.from("customers").delete().eq("id", id).eq("user_id", user.id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/customers");
  redirect("/customers");
}
