import { Container } from "../ui/container";

const steps = [
  {
    title: "Add your product",
    body: "Upload a photo and fill in the name, price and a few words about it. Physical or digital, both work.",
  },
  {
    title: "Choose how people buy",
    body: "Orders on WhatsApp, your own checkout link, or a simple “contact me”. You stay in control of payment.",
  },
  {
    title: "Share your link",
    body: "Get a clean link like creatorpage.com/p/your-product. Put it in your bio, stories or messages.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-y border-line/70 bg-surface py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-accent">How it works</p>
          <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Three steps. About a minute.</h2>
        </div>
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-[var(--radius-card)] border border-line bg-canvas p-7">
              <span className="font-display text-5xl text-accent/80">{i + 1}</span>
              <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
