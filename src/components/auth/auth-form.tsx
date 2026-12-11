"use client";

import Link from "next/link";
import { useActionState } from "react";
import { logIn, signUp, type AuthState } from "@/app/auth/actions";
import { Button } from "../ui/button";
import { Alert, Field, Input } from "../ui/field";

export function AuthForm({ mode, next, notice }: { mode: "login" | "signup"; next?: string; notice?: string }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(mode === "login" ? logIn : signUp, {});
  const isLogin = mode === "login";

  if (state.message) {
    return (
      <div className="space-y-4 text-center">
        <div className="mx-auto grid size-12 place-items-center rounded-full bg-accent-soft text-xl text-accent">✉</div>
        <p className="text-ink-soft">{state.message}</p>
        <p className="text-sm text-ink-faint">You can close this tab after confirming.</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5" noValidate>
      {notice && <Alert>{notice}</Alert>}
      {state.error && <Alert>{state.error}</Alert>}
      <input type="hidden" name="next" value={next ?? ""} />
      <Field label="Email" htmlFor="email">
        <Input id="email" name="email" type="email" autoComplete="email" required defaultValue={state.email} placeholder="you@example.com" />
      </Field>
      <Field label="Password" htmlFor="password" hint={isLogin ? undefined : "At least 8 characters."}>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete={isLogin ? "current-password" : "new-password"}
          required
          minLength={8}
        />
      </Field>
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Please wait…" : isLogin ? "Log in" : "Create account"}
      </Button>
      <p className="text-center text-sm text-ink-soft">
        {isLogin ? "New to Creator Page? " : "Already have an account? "}
        <Link href={isLogin ? "/signup" : "/login"} className="font-medium text-accent hover:underline">
          {isLogin ? "Create an account" : "Log in"}
        </Link>
      </p>
    </form>
  );
}
