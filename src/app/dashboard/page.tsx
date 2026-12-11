import type { Metadata } from "next";
import Link from "next/link";
import { CopyLinkButton } from "@/components/dashboard/copy-button";
import { DeleteButton } from "@/components/dashboard/delete-button";
import { ButtonLink } from "@/components/ui/button";
import { formatNumber, formatPrice } from "@/lib/format";
import { getMyProducts, productImageUrl } from "@/lib/products";

export const metadata: Metadata = { title: "My pages" };

export default async function DashboardPage() {
  const products = await getMyProducts();

  return (
    <>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl sm:text-5xl">Your product pages</h1>
          <p className="mt-2 text-ink-soft">
            {products.length === 0 ? "You haven't created any pages yet." : `${products.length} page${products.length === 1 ? "" : "s"}`}
          </p>
        </div>
        <ButtonLink href="/dashboard/new" size="lg">+ New product page</ButtonLink>
      </div>

      {products.length === 0 ? (
        <div className="rounded-[var(--radius-card)] border border-dashed border-line bg-surface px-6 py-16 text-center">
          <p className="font-display text-3xl">Let&apos;s make your first page</p>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">Add a photo, a price and a short description. You&apos;ll get a link to share in about a minute.</p>
          <ButtonLink href="/dashboard/new" size="lg" className="mt-8">Create Your Product Page</ButtonLink>
        </div>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.id} className="flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface shadow-soft">
              <Link href={`/p/${p.slug}`} target="_blank" className="relative block aspect-[4/3] bg-canvas">
                {/* eslint-disable-next-line @next/next/no-img-element -- images are resized before upload */}
                <img src={productImageUrl(p.image_path)} alt={p.name} className="size-full object-cover" loading="lazy" />
                <span className="absolute left-3 top-3 rounded-full bg-surface/95 px-2.5 py-1 text-xs font-medium">
                  {formatNumber(p.view_count)} view{p.view_count === 1 ? "" : "s"}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="line-clamp-2 font-semibold">{p.name}</h2>
                  <p className="shrink-0 font-semibold">{formatPrice(p.price, p.currency)}</p>
                </div>
                <p className="mt-1 truncate text-sm text-ink-faint">/p/{p.slug}</p>
                <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
                  <CopyLinkButton path={`/p/${p.slug}`} />
                  <ButtonLink href={`/dashboard/products/${p.id}/edit`} variant="secondary" size="sm">Edit</ButtonLink>
                  <ButtonLink href={`/p/${p.slug}`} target="_blank" variant="ghost" size="sm" className="px-3">View</ButtonLink>
                  <DeleteButton productId={p.id} productName={p.name} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
