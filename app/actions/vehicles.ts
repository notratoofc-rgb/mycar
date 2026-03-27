"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return { supabase, user };
}

export async function createVehicle(formData: FormData) {
  const model = String(formData.get("model") ?? "").trim();
  const year = Number(formData.get("year"));
  const price = Number(String(formData.get("price") ?? "").replace(",", "."));
  if (!model || !Number.isFinite(year) || !Number.isFinite(price)) {
    throw new Error("Preencha modelo, ano e preço.");
  }
  const { supabase, user } = await requireUser();

  const { error } = await supabase.from("vehicles").insert({
    user_id: user.id,
    model,
    year: Math.round(year),
    price,
  });

  if (error) throw new Error(error.message);
  revalidatePath("/vehicles");
  redirect("/vehicles");
}

export async function updateVehicle(id: string, formData: FormData) {
  const model = String(formData.get("model") ?? "").trim();
  const year = Number(formData.get("year"));
  const price = Number(String(formData.get("price") ?? "").replace(",", "."));
  if (!model || !Number.isFinite(year) || !Number.isFinite(price)) {
    throw new Error("Preencha modelo, ano e preço.");
  }
  const { supabase, user } = await requireUser();

  const { error } = await supabase
    .from("vehicles")
    .update({
      model,
      year: Math.round(year),
      price,
    })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) throw new Error(error.message);
  revalidatePath("/vehicles");
  redirect("/vehicles");
}

export async function deleteVehicle(id: string) {
  const { supabase, user } = await requireUser();
  const { error } = await supabase.from("vehicles").delete().eq("id", id).eq("user_id", user.id);
  if (error) throw new Error(error.message);
  revalidatePath("/vehicles");
  redirect("/vehicles");
}
