import { signOut } from "@/app/actions/auth";

export function LogoutButton() {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 active:bg-slate-100 dark:text-slate-400 dark:active:bg-slate-800"
      >
        Sair
      </button>
    </form>
  );
}
