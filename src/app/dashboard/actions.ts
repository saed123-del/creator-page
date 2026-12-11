"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { makeSlug } from "@/lib/slug";
import { PRODUCT_IMAGES_BUCKET } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { productSchema, type FormState, type ProductInput } from "@/lib/validation";

const FIELDS = [
  "name", "description", "price", "currency", "product_type", "purchase_method", "whatsapp_number",
  "checkout_url", "contact_email", "seller_name", "instagram_url", "tiktok_url", "youtube_url", "website_url", "image_path",
] as const;

/** Reads the form, validates it and returns either clean data or friendly errors. */
function parseForm(formData: FormData, userId: string): { data?: ProductInput; state?: FormState } {
  const values: Record<string, string> = {};
  for (const f of FIELDS) values[f] = String(formData.get(f) ?? "");

  const parsed = productSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: FormState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ProductInput;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { state: { error: "Please fix the highlighted fields.", fieldErrors, values } };
  }

  // The photo must be inside this user's own folder.
  if (!parsed.data.image_path.startsWith(`${userId}/`)) {
    return { state: { error: "Please upload the photo again.", fieldErrors: { image_path: "Please upload the photo again" }, values } };
  }
  return { data: parsed.data };
}

async function requireUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");
  return { supabase, user: data.user };
}

export async function createProduct(_prev: FormState, formData: FormData): Promise<FormState> {
  const { supabase, user } = await requireUser();
  const { data, state } = parseForm(formData, user.id);
  if (!data) return state!;

  // Try a couple of times in the (very unlikely) case the random URL is already taken.
  for (let attempt = 0; attempt < 3; attempt++) {
    const { data: row, error } = await supabase
      .from("products")
      .insert({ ...data, user_id: user.id, slug: makeSlug(data.name) })
      .select("id")
      .single();

    if (!error) {
      revalidatePath("/dashboard");
      redirect(`/dashboard/products/${row.id}/success`);
    }
    if (error.code !== "23505") {
      console.error("createProduct failed", error);
      return { error: "We couldn't save your product. Please try again.", values: Object.fromEntries(formData) as Record<string, string> };
    }
  }
  return { error: "We couldn't save your product. Please try again." };
}

export async function updateProduct(productId: string, _prev: FormState, formData: FormData): Promise<FormState> {
  const { supabase, user } = await requireUser();
  const { data, state } = parseForm(formData, user.id);
  if (!data) return state!;

  const { data: existing } = await supabase
    .from("products")
    .select("image_path")
    .eq("id", productId)
    .eq("user_id", user.id)
    .maybeSingle();
  if (!existing) return { error: "This product no longer exists." };

  const { error } = await supabase.from("products").update(data).eq("id", productId).eq("user_id", user.id);
  if (error) {
    console.error("updateProduct failed", error);
    return { error: "We couldn't save your changes. Please try again.", values: Object.fromEntries(formData) as Record<string, string> };
  }

  // Remove the old photo if it was replaced.
  if (existing.image_path !== data.image_path) {
    await supabase.storage.from(PRODUCT_IMAGES_BUCKET).remove([existing.image_path]);
  }

  revalidatePath("/dashboard");
  redirect(`/dashboard/products/${productId}/success?updated=1`);
}

export async function deleteProduct(productId: string): Promise<{ error?: string }> {
  const { supabase, user } = await requireUser();

  const { data: deleted, error } = await supabase
    .from("products")
    .delete()
    .eq("id", productId)
    .eq("user_id", user.id)
    .select("image_path")
    .maybeSingle();

  if (error) {
    console.error("deleteProduct failed", error);
    return { error: "We couldn't delete this page. Please try again." };
  }
  if (deleted) await supabase.storage.from(PRODUCT_IMAGES_BUCKET).remove([deleted.image_path]);

  revalidatePath("/dashboard");
  return {};
}
