import { Container } from "../ui/container";

const faqs = [
  {
    q: "Do I need a website or any technical skills?",
    a: "No. If you can post on Instagram, you can use Creator Page. Fill in a short form and your page is ready.",
  },
  {
    q: "How do customers pay me?",
    a: "You choose. Customers can message you on WhatsApp with the order pre-written, go to your own payment link (like Stripe, PayPal, Gumroad or your bank's link), or contact you directly. Creator Page never touches the money.",
  },
  {
    q: "Can I sell digital products?",
    a: "Yes. Ebooks, templates, courses, presets and files all work. Just pick “Digital product” and add your checkout link.",
  },
  {
    q: "Can I change my page after sharing the link?",
    a: "Yes. Edit the price, photo or text at any time from your dashboard. Your link stays the same, so anything you already shared keeps working.",
  },
  {
    q: "Does it work on phones?",
    a: "Every page is designed mobile-first, because that's where your audience will open it.",
  },
  {
    q: "Is it really free?",
    a: "Yes, during early access every feature listed in the Free plan costs nothing. A paid Pro plan with extras may come later, and it will be optional.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-line/70 bg-surface py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="text-sm font-medium text-accent">FAQ</p>
          <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Questions, answered.</h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-6 text-left font-medium">
                {item.q}
                <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-ink-soft transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 pr-12 leading-relaxed text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
