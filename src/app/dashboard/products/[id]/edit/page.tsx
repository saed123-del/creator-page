import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { updateProduct } from "@/app/dashboard/actions";
import { ProductForm } from "@/components/product/product-form";
import { getCurrentUser, getMyProduct, productImageUrl } from "@/lib/products";

export const metadata: Metadata = { title: "Edit product" };

export default async function EditProductPage({ params }: PageProps<"/dashboard/products/[id]/edit">) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const product = await getMyProduct(id);
  if (!product) notFound();

  const defaults: Record<string, string> = {};
  for (const [k, val] of Object.entries(product)) defaults[k] = val == null ? "" : String(val);
  defaults.image_url = productImageUrl(product.image_path);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-4xl sm:text-5xl">Edit product</h1>
      <p className="mb-10 mt-2 text-ink-soft">Your link stays the same: /p/{product.slug}</p>
      <ProductForm userId={user.id} action={updateProduct.bind(null, product.id)} defaults={defaults} submitLabel="Save changes" />
    </div>
  );
}
