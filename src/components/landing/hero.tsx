import { ButtonLink } from "../ui/button";
import { Container } from "../ui/container";
import { ProductPreview } from "./product-preview";

const platforms = ["Instagram", "TikTok", "WhatsApp", "YouTube", "Snapchat", "X"];

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-16 sm:pt-24 lg:pb-28">
      {/* background: faint grid + colored glows */}
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/25 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-10%] top-40 h-[360px] w-[360px] rounded-full bg-accent-2/20 blur-[100px]" />

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-ink-soft backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Free during early access
          </p>
          <h1 className="font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
            Turn your product into a beautiful sales page <span className="text-brand">in seconds.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Add a photo, a price and a short description. Get a polished product page with its own link to share on
            Instagram, TikTok, WhatsApp or anywhere else. No website, no code.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/signup" size="lg">
              Create Your Product Page
              <span aria-hidden>→</span>
            </ButtonLink>
            <ButtonLink href="#how-it-works" variant="secondary" size="lg">
              See how it works
            </ButtonLink>
          </div>
          <div className="mt-12">
            <p className="text-xs uppercase tracking-[0.2em] text-ink-faint">Share it anywhere</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-soft/70">
              {platforms.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          </div>
        </div>
        <ProductPreview />
      </Container>
    </section>
  );
}
