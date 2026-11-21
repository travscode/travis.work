"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/admin/actions";

export const inputClass =
  "w-full rounded-lg bg-tw-grey-dark/40 border border-tw-grey-dark px-3 py-2.5 text-sm text-tw-white placeholder:text-tw-grey focus:outline-none focus:border-tw-white/60";
export const labelClass = "block text-[11px] uppercase tracking-[0.15em] text-tw-grey mb-1.5";
export const buttonClass =
  "rounded-full bg-tw-white text-tw-black px-5 py-2.5 text-sm font-object-bold hover:bg-tw-accent transition-colors disabled:opacity-50";

export default function AuthForm({
  action,
  mode,
}: {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  mode: "login" | "signup";
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const signup = mode === "signup";
  return (
    <form action={formAction} className="max-w-sm mx-auto mt-12 flex flex-col gap-4">
      <div>
        <h1 className="font-object-bold text-2xl">{signup ? "Create the admin account" : "Log in"}</h1>
        <p className="text-sm text-tw-grey mt-1">
          {signup
            ? "No one has an account yet, so the first sign up becomes the admin. After that, sign up closes."
            : "Manage your projects and drops."}
        </p>
      </div>
      {signup && (
        <label>
          <span className={labelClass}>Name</span>
          <input name="name" className={inputClass} autoComplete="name" />
        </label>
      )}
      <label>
        <span className={labelClass}>Email</span>
        <input name="email" type="email" required className={inputClass} autoComplete="email" />
      </label>
      <label>
        <span className={labelClass}>Password</span>
        <input
          name="password"
          type="password"
          required
          minLength={signup ? 8 : undefined}
          className={inputClass}
          autoComplete={signup ? "new-password" : "current-password"}
        />
      </label>
      {state?.error && <p className="text-sm text-red-400">{state.error}</p>}
      <button className={buttonClass} disabled={pending}>
        {pending ? "One sec..." : signup ? "Create account" : "Log in"}
      </button>
    </form>
  );
}
