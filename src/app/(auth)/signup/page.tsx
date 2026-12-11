import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Create your account" };

export default function SignupPage() {
  return (
    <>
      <h1 className="font-display text-4xl">Create your account</h1>
      <p className="mb-8 mt-2 text-ink-soft">Free, and your first product page takes about a minute.</p>
      <AuthForm mode="signup" />
    </>
  );
}
