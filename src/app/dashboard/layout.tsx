import { Suspense } from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { Container } from "@/components/ui/container";
import { getCurrentUser } from "@/lib/products";
import { redirect } from "next/navigation";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={<div className="h-16 border-b border-line/70 bg-surface" />}>
        <Header />
      </Suspense>
      <main className="flex-1 py-10 sm:py-14">
        <Container>
          <Suspense fallback={<p className="text-ink-faint">Loading…</p>}>{children}</Suspense>
        </Container>
      </main>
    </div>
  );
}

async function Header() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return <DashboardHeader email={user.email ?? ""} />;
}
