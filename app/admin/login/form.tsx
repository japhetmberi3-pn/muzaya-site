"use client";

import { useActionState } from "react";
import { login } from "../actions";
import { inputCls } from "@/components/admin/ui";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">E-mail</span>
        <input name="email" type="email" required autoComplete="username" className={inputCls} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Mot de passe</span>
        <input name="password" type="password" required autoComplete="current-password" className={inputCls} />
      </label>
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <button disabled={pending} className="w-full rounded-full bg-emerald py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60">
        {pending ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}
