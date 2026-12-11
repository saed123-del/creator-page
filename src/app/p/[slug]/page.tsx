import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { after } from "next/server";
import { Suspense } from "react";
import { SalesPage } from "@/components/product/sales-page";
import { formatPrice } from "@/lib/format";
import { getProductBySlug, productImageUrl } from "@/lib/products";
import { createClient } from "@/lib/supabase/server";

export async function generateMetadata({ params }: PageProps<"/p/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Page not found" };
  const description = `${formatPrice(product.price, product.currency)} · ${product.description.slice(0, 150)}`;
  const image = productImageUrl(product.image_path);
  return {
    title: `${product.name} by ${product.seller_name}`,
    description,
    // These control the preview card when the link is shared on WhatsApp, X, etc.
    openGraph: { title: product.name, description, images: [{ url: image }], type: "website" },
    twitter: { card: "summary_large_image", title: product.name, description, images: [image] },
  };
}

export default function ProductPage({ params }: PageProps<"/p/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Product params={params} />
    </Suspense>
  );
}

async function Product({ params }: { params: PageProps<"/p/[slug]">["params"] }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const h = await headers();
  const pageUrl = `${h.get("x-forwarded-proto") ?? "https"}://${h.get("host")}/p/${slug}`;

  // Count the visit after the page is sent, so it never slows the page down.
  const isPrefetch = h.get("next-router-prefetch") || h.get("purpose") === "prefetch";
  if (!isPrefetch) {
    const supabase = await createClient();
    after(async () => {
      const { error } = await supabase.rpc("increment_product_view", { p_slug: slug });
      if (error) console.error("Could not count page view", error.message);
    });
  }

  return <SalesPage product={product} pageUrl={pageUrl} />;
}
