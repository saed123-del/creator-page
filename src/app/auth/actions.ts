"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authSchema } from "@/lib/validation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error?: string; message?: string; email?: string };

/** Only allow redirects to pages inside this site (never to another website). */
function safeNext(value: FormDataEntryValue | null) {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
}

function friendlyAuthError(message: string) {
  const m = message.toLowerCase();
  if (m.includes("invalid login")) return "That email and password don't match. Please try again.";
  if (m.includes("email not confirmed")) return "Please confirm your email first. Check your inbox for the link we sent.";
  if (m.includes("already registered")) return "An account with this email already exists. Try logging in instead.";
  if (m.includes("rate limit")) return "Too many attempts. Please wait a minute and try again.";
  if (m.includes("email address") && m.includes("invalid")) return "That email address doesn't look right. Please check it.";
  if (m.includes("password")) return message;
  console.error("Auth error:", message);
  return "Something went wrong. Please try again.";
}

export async function signUp(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = authSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  const email = String(formData.get("email") ?? "");
  if (!parsed.success) return { error: parsed.error.issues[0].message, email };

  const h = await headers();
  const origin = h.get("origin") ?? `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    ...parsed.data,
    options: { emailRedirectTo: `${origin}/auth/callback?next=/dashboard/new` },
  });
  if (error) return { error: friendlyAuthError(error.message), email };

  // Supabase returns a user with no identities when the email is already taken.
  if (data.user && data.user.identities?.length === 0) {
    return { error: "An account with this email already exists. Try logging in instead.", email };
  }

  // If email confirmation is turned off in Supabase, the user is logged in right away.
  if (data.session) redirect("/dashboard/new");

  return { message: `Almost there! We sent a confirmation link to ${parsed.data.email}. Open it to activate your account.` };
}

export async function logIn(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = authSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  const email = String(formData.get("email") ?? "");
  if (!parsed.success) return { error: parsed.error.issues[0].message, email };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: friendlyAuthError(error.message), email };

  redirect(safeNext(formData.get("next")));
}

export async function logOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
