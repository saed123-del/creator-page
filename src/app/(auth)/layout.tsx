import { Logo } from "@/components/ui/logo";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-12">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/25 blur-[120px]" />
      <div className="relative mb-8">
        <Logo />
      </div>
      <div className="card-glow relative w-full max-w-md rounded-[var(--radius-card)] p-8 shadow-lift sm:p-10">{children}</div>
    </div>
  );
}
