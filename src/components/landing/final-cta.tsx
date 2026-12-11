import { ButtonLink } from "../ui/button";
import { Container } from "../ui/container";

export function FinalCta() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="rounded-[2rem] bg-ink px-8 py-16 text-center text-white sm:px-16">
          <h2 className="mx-auto max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
            Your next post could have a buy button.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/70">Create your first product page now. It&apos;s free and takes about a minute.</p>
          <ButtonLink href="/signup" size="lg" className="mt-8 bg-white !text-ink hover:bg-white/90">
            Create Your Product Page
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
