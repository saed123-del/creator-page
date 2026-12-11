import { Container } from "../ui/container";

const steps = [
  {
    icon: "M4 16l4.6-4.6a2 2 0 0 1 2.8 0L16 16m-2-2 1.6-1.6a2 2 0 0 1 2.8 0L20 14M14 8h.01M6 20h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z",
    title: "Add your product",
    body: "Upload a photo and fill in the name, price and a few words about it. Physical or digital, both work.",
  },
  {
    icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3Z",
    title: "Choose how people buy",
    body: "Orders on WhatsApp, your own checkout link, or a simple “contact me”. You stay in control of payment.",
  },
  {
    icon: "M13.8 10.2a4 4 0 0 0-5.6 0l-4 4a4 4 0 1 0 5.6 5.6l1.1-1.1m-.7-4.9a4 4 0 0 0 5.6 0l4-4a4 4 0 0 0-5.6-5.6l-1.1 1.1",
    title: "Share your link",
    body: "Get a clean link like creatorpage.com/p/your-product. Put it in your bio, stories or messages.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-accent">How it works</p>
          <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Three steps. About a minute.</h2>
        </div>
        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="card-glow group relative overflow-hidden rounded-[var(--radius-card)] p-7">
              <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-accent/10 blur-2xl transition-opacity group-hover:opacity-100 md:opacity-0" />
              <div className="flex items-center justify-between">
                <span className="bg-brand grid size-11 place-items-center rounded-xl text-white">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden>
                    <path d={step.icon} />
                  </svg>
                </span>
                <span className="font-mono text-sm text-ink-faint">0{i + 1}</span>
              </div>
              <h3 className="mt-8 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
