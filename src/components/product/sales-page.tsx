import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { productImageUrl, type Product } from "@/lib/products";
import { SocialIcon } from "./social-icons";
import { StickyBuyBar } from "./sticky-buy-bar";

type Cta = { label: string; href: string; external: boolean; icon?: string };

function primaryCta(p: Product, pageUrl: string): Cta {
  const price = formatPrice(p.price, p.currency);
  if (p.purchase_method === "whatsapp" && p.whatsapp_number) {
    const text = `Hi ${p.seller_name}! I'd like to order "${p.name}" (${price}).\n${pageUrl}`;
    return { label: "Order on WhatsApp", href: `https://wa.me/${p.whatsapp_number}?text=${encodeURIComponent(text)}`, external: true, icon: "whatsapp" };
  }
  if (p.purchase_method === "payment_link" && p.checkout_url) {
    return { label: p.product_type === "digital" ? "Buy & download" : "Buy now", href: p.checkout_url, external: true };
  }
  return { label: "Contact the seller", href: "#contact", external: false };
}

function contactLinks(p: Product, pageUrl: string) {
  const links: { name: string; label: string; href: string }[] = [];
  if (p.whatsapp_number) {
    const text = `Hi ${p.seller_name}! I have a question about "${p.name}".\n${pageUrl}`;
    links.push({ name: "whatsapp", label: "WhatsApp", href: `https://wa.me/${p.whatsapp_number}?text=${encodeURIComponent(text)}` });
  }
  if (p.contact_email) links.push({ name: "email", label: "Email", href: `mailto:${p.contact_email}?subject=${encodeURIComponent(p.name)}` });
  if (p.instagram_url) links.push({ name: "instagram", label: "Instagram", href: p.instagram_url });
  if (p.tiktok_url) links.push({ name: "tiktok", label: "TikTok", href: p.tiktok_url });
  if (p.youtube_url) links.push({ name: "youtube", label: "YouTube", href: p.youtube_url });
  if (p.website_url) links.push({ name: "website", label: "Website", href: p.website_url });
  return links;
}

function CtaButton({ cta, className = "", id, tabIndex }: { cta: Cta; className?: string; id?: string; tabIndex?: number }) {
  return (
    <a
      id={id}
      tabIndex={tabIndex}
      href={cta.href}
      {...(cta.external ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {})}
      className={`inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-brand px-8 text-base font-medium text-white shadow-[0_10px_40px_-10px_rgb(124_92_255/0.7)] transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    >
      {cta.icon && <SocialIcon name={cta.icon} />}
      {cta.label}
    </a>
  );
}

export function SalesPage({ product: p, pageUrl }: { product: Product; pageUrl: string }) {
  const cta = primaryCta(p, pageUrl);
  const contacts = contactLinks(p, pageUrl);
  const price = formatPrice(p.price, p.currency);

  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      <main className="mx-auto grid max-w-6xl gap-8 px-0 sm:px-8 sm:pt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-16">
        {/* Photo */}
        <div className="lg:sticky lg:top-16 lg:self-start">
          <div className="relative aspect-square overflow-hidden bg-surface sm:rounded-[2rem] sm:border sm:border-line sm:shadow-soft lg:aspect-[4/5]">
            {/* eslint-disable-next-line @next/next/no-img-element -- images are resized before upload */}
            <img src={productImageUrl(p.image_path)} alt={p.name} className="size-full object-cover" fetchPriority="high" />
          </div>
        </div>

        {/* Details */}
        <div className="px-5 sm:px-0 lg:py-6">
          <p className="inline-flex rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-soft">
            {p.product_type === "digital" ? "Digital product" : "Physical product"}
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{p.name}</h1>
          <p className="mt-5 text-3xl font-semibold tracking-tight">{price}</p>

          <CtaButton cta={cta} id="buy" className="mt-8 flex w-full" />
          {p.purchase_method === "payment_link" && (
            <p className="mt-3 text-center text-xs text-ink-faint">You&apos;ll complete payment on the seller&apos;s checkout page.</p>
          )}

          <div className="mt-10 border-t border-line pt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-faint">About this product</h2>
            <p className="mt-4 whitespace-pre-line text-[17px] leading-relaxed text-ink-soft">{p.description}</p>
          </div>

          {/* Seller */}
          <section id="contact" className="mt-10 scroll-mt-8 rounded-[var(--radius-card)] border border-line bg-surface p-6 shadow-soft">
            <div className="flex items-center gap-4">
              <div className="bg-brand grid size-12 shrink-0 place-items-center rounded-full font-display text-xl text-white">
                {p.seller_name.trim().charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-xs text-ink-faint">Sold by</p>
                <p className="font-semibold">{p.seller_name}</p>
              </div>
            </div>
            {contacts.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {contacts.map((c) => (
                  <a
                    key={c.name}
                    href={c.href}
                    target={c.name === "email" ? undefined : "_blank"}
                    rel="noopener noreferrer nofollow"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
                  >
                    <SocialIcon name={c.name} className="size-4" />
                    {c.label}
                  </a>
                ))}
              </div>
            )}
          </section>

          <p className="mt-12 pb-6 text-center text-xs text-ink-faint lg:text-left">
            Made with{" "}
            <Link href="/" className="font-medium text-ink-soft hover:text-accent">
              Creator Page
            </Link>
          </p>
        </div>
      </main>

      {/* Sticky buy bar on phones */}
      <StickyBuyBar targetId="buy">
        <div className="mx-auto flex max-w-xl items-center gap-4">
          <div className="min-w-0">
            <p className="truncate text-xs text-ink-faint">{p.name}</p>
            <p className="font-semibold">{price}</p>
          </div>
          <CtaButton cta={cta} tabIndex={-1} className="ml-auto h-12 flex-1 px-5 text-sm" />
        </div>
      </StickyBuyBar>
    </div>
  );
}
