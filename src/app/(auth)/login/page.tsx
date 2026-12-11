import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <>
      <h1 className="font-display text-4xl">Welcome back</h1>
      <p className="mb-8 mt-2 text-ink-soft">Log in to manage your product pages.</p>
      <Suspense>
        <LoginForm searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function LoginForm({ searchParams }: { searchParams: PageProps<"/login">["searchParams"] }) {
  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : undefined;
  const notice =
    params.error === "confirm" ? "That confirmation link is invalid or has expired. Try logging in, or sign up again." : undefined;
  return <AuthForm mode="login" next={next} notice={notice} />;
}
