"use client";

import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SignupForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [info, setInfo] = useState<string | null>(null);
  const supabase = createClient();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setPending(true);
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "");
    const password = String(fd.get("password") ?? "");
    const origin = typeof window !== "undefined" ? window.location.origin : "";

    const { data, error: err } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
        emailRedirectTo: origin ? `${origin}/auth/callback` : undefined,
      },
    });
    setPending(false);
    if (err) {
      setError(err.message);
      return;
    }
    if (data.session) {
      router.refresh();
      router.push("/");
      return;
    }
    setInfo("Confirme seu e-mail para ativar a conta (se a confirmação estiver ativa no projeto).");
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-sm flex-col gap-4">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Nome</span>
        <input
          name="name"
          required
          autoComplete="name"
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">E-mail</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Senha</span>
        <input
          name="password"
          type="password"
          required
          autoComplete="new-password"
          minLength={6}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
        />
      </label>
      {error ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      ) : null}
      {info ? (
        <p className="text-sm text-slate-600 dark:text-slate-400" role="status">
          {info}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-2xl bg-emerald-600 py-3.5 text-base font-semibold text-white disabled:opacity-60 dark:bg-emerald-500"
      >
        {pending ? "Criando…" : "Criar conta"}
      </button>
      <p className="text-center text-sm text-slate-600 dark:text-slate-400">
        Já tem conta?{" "}
        <Link href="/login" className="font-semibold text-emerald-700 dark:text-emerald-400">
          Entrar
        </Link>
      </p>
    </form>
  );
}
