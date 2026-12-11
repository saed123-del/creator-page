import { ButtonLink } from "../ui/button";
import { Container } from "../ui/container";

const freeFeatures = [
  "Unlimited product pages",
  "Your own link for every product",
  "WhatsApp, checkout link or contact buttons",
  "Edit or delete pages any time",
  "Page view counts",
];

const proFeatures = ["Custom domain", "Remove Creator Page branding", "More themes and colors", "Detailed visit insights"];

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 text-accent-2" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-accent">Pricing</p>
          <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Start free. Stay simple.</h2>
          <p className="mt-4 text-ink-soft">Everything you need to sell with a link is free while we&apos;re in early access.</p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="relative flex flex-col rounded-[var(--radius-card)] border border-accent/40 bg-surface p-8 shadow-lift">
            <div className="bg-brand pointer-events-none absolute inset-x-8 -top-px h-px" />
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Free</h3>
              <span className="bg-brand rounded-full px-3 py-1 text-xs font-medium text-white">Early access</span>
            </div>
            <p className="mt-5 font-display text-5xl">
              $0<span className="font-sans text-base text-ink-faint"> / month</span>
            </p>
            <ul className="mt-7 space-y-3 text-sm">
              {freeFeatures.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check />
                  {f}
                </li>
              ))}
            </ul>
            <ButtonLink href="/signup" className="mt-8 w-full">
              Create your free page
            </ButtonLink>
          </div>

          <div className="flex flex-col rounded-[var(--radius-card)] border border-line bg-white/[0.02] p-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Pro</h3>
              <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft">Coming soon</span>
            </div>
            <p className="mt-5 font-display text-5xl text-ink-soft">
              $9<span className="font-sans text-base text-ink-faint"> / month</span>
            </p>
            <ul className="mt-7 space-y-3 text-sm text-ink-soft">
              {proFeatures.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-8 text-center text-sm text-ink-faint">Not available yet. Free users will hear first.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
