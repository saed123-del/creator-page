import { logOut } from "@/app/auth/actions";
import { ButtonLink } from "../ui/button";
import { Container } from "../ui/container";
import { Logo } from "../ui/logo";

export function DashboardHeader({ email }: { email: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/70 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />
        <div className="flex items-center gap-2">
          <ButtonLink href="/dashboard" variant="ghost" size="sm" className="hidden sm:inline-flex">
            My pages
          </ButtonLink>
          <span className="hidden max-w-48 truncate text-sm text-ink-faint md:block">{email}</span>
          <form action={logOut}>
            <button type="submit" className="px-3 text-sm text-ink-soft hover:text-ink">
              Log out
            </button>
          </form>
        </div>
      </Container>
    </header>
  );
}
