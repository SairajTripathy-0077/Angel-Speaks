"use client";

import { useActionState } from "react";
import { login } from "./actions";
import { Star } from "@/components/ui";

export default function Login() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <div className="grid min-h-svh place-items-center px-5">
      <form action={action} className="frame w-full max-w-sm bg-paper-2 p-8 text-center">
        <Star className="mx-auto h-6 w-6 text-accent" />
        <h1 className="mx-auto mt-4 font-royal text-3xl font-bold text-ink">Admin</h1>
        <label htmlFor="password" className="mt-8 block text-left text-sm text-muted">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          aria-invalid={!!error}
          aria-describedby={error ? "login-error" : undefined}
          className="field"
        />
        {error && (
          <p id="login-error" role="alert" className="mt-3 text-left text-sm text-error">
            {error}
          </p>
        )}
        <button type="submit" disabled={pending} className="btn btn-gold mt-6 w-full">
          {pending ? "Checking…" : "Log in"}
        </button>
      </form>
    </div>
  );
}
