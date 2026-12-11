import { Container } from "./ui/container";
import { Logo } from "./ui/logo";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line/70 py-10">
      <Container className="flex flex-col items-start justify-between gap-4 text-sm text-ink-faint sm:flex-row sm:items-center">
        <Logo />
        <p>© Creator Page. Made for creators.</p>
      </Container>
    </footer>
  );
}
