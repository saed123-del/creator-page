import { ButtonLink } from "../ui/button";
import { Container } from "../ui/container";
import { ProductPreview } from "./product-preview";

export function Hero() {
  return (
    <section className="pb-20 pt-14 sm:pt-20 lg:pb-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-soft">
            <span className="size-1.5 rounded-full bg-accent" />
            For creators, sellers and small brands
          </p>
          <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Turn your product into a beautiful sales page{" "}
            <em className="text-accent">in seconds.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Add a photo, a price and a short description. Creator Page builds a polished product page with
            its own link that you can share on Instagram, TikTok, WhatsApp or anywhere else. No website,
            no code.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/signup" size="lg">
              Create Your Product Page
            </ButtonLink>
            <ButtonLink href="#how-it-works" variant="ghost" size="lg">
              See how it works
            </ButtonLink>
          </div>
          <p className="mt-5 text-sm text-ink-faint">Free to start. Your first page takes about a minute.</p>
        </div>
        <ProductPreview />
      </Container>
    </section>
  );
}
