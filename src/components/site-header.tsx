import Link from "next/link";
import { ButtonLink } from "./ui/button";
import { Container } from "./ui/container";
import { Logo } from "./ui/logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/60 bg-canvas/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-ink-soft md:flex">
          <a href="#how-it-works" className="hover:text-ink">How it works</a>
          <a href="#pricing" className="hover:text-ink">Pricing</a>
          <a href="#faq" className="hover:text-ink">FAQ</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login" className="px-2 text-sm text-ink-soft hover:text-ink sm:px-3">
            Log in
          </Link>
          <ButtonLink href="/signup" size="sm">Get started</ButtonLink>
        </div>
      </Container>
    </header>
  );
}
