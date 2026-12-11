import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CopyLinkButton } from "@/components/dashboard/copy-button";
import { ShareButton } from "@/components/dashboard/share-button";
import { ButtonLink } from "@/components/ui/button";
import { getMyProduct, productImageUrl } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { LinkDisplay } from "@/components/dashboard/link-display";

export const metadata: Metadata = { title: "Your page is live" };

export default async function SuccessPage({ params, searchParams }: PageProps<"/dashboard/products/[id]/success">) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const product = await getMyProduct(id);
  if (!product) notFound();
  const path = `/p/${product.slug}`;
  const updated = sp.updated === "1";

  return (
    <div className="mx-auto max-w-xl text-center">
      <div className="mx-auto grid size-16 place-items-center rounded-full bg-accent text-2xl text-white shadow-lift">✓</div>
      <h1 className="mt-6 font-display text-4xl sm:text-5xl">{updated ? "Changes saved" : "Your page is live!"}</h1>
      <p className="mt-3 text-ink-soft">
        {updated ? "Your page is updated. The link hasn't changed." : "Share this link in your bio, stories or messages."}
      </p>

      <div className="mt-8 flex items-center gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-4 text-left shadow-soft">
        {/* eslint-disable-next-line @next/next/no-img-element -- images are resized before upload */}
        <img src={productImageUrl(product.image_path)} alt="" className="size-16 shrink-0 rounded-xl object-cover" />
        <div className="min-w-0">
          <p className="truncate font-semibold">{product.name}</p>
          <p className="text-sm text-ink-soft">{formatPrice(product.price, product.currency)}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-[var(--radius-card)] border border-accent/30 bg-accent-soft/50 p-3 sm:flex-row sm:items-center">
        <LinkDisplay path={path} />
        <CopyLinkButton path={path} variant="primary" size="md" />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <ButtonLink href={path} target="_blank" variant="secondary">Preview page</ButtonLink>
        <ButtonLink href={`/dashboard/products/${product.id}/edit`} variant="secondary">Edit product</ButtonLink>
        <ShareButton path={path} title={product.name} />
      </div>

      <ButtonLink href="/dashboard" variant="ghost" className="mt-10">Go to my pages →</ButtonLink>
    </div>
  );
}
