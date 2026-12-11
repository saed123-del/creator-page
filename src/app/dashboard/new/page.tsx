import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProductForm } from "@/components/product/product-form";
import { getCurrentUser } from "@/lib/products";
import { createProduct } from "../actions";

export const metadata: Metadata = { title: "New product page" };

export default async function NewProductPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-4xl sm:text-5xl">Create your product page</h1>
      <p className="mb-10 mt-2 text-ink-soft">Fill in the basics. You can change everything later.</p>
      <ProductForm userId={user.id} action={createProduct} submitLabel="Generate my page" />
    </div>
  );
}
