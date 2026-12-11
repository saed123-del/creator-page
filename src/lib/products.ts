import "server-only";
import { createClient } from "./supabase/server";
import { getSupabaseEnv, PRODUCT_IMAGES_BUCKET } from "./supabase/env";

export type Product = {
  id: string;
  user_id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  product_type: "physical" | "digital";
  purchase_method: "whatsapp" | "payment_link" | "contact";
  whatsapp_number: string | null;
  checkout_url: string | null;
  contact_email: string | null;
  seller_name: string;
  instagram_url: string | null;
  tiktok_url: string | null;
  youtube_url: string | null;
  website_url: string | null;
  image_path: string;
  view_count: number;
  created_at: string;
  updated_at: string;
};

/** Public web address of an uploaded image. */
export function productImageUrl(path: string) {
  const { url } = getSupabaseEnv();
  return `${url}/storage/v1/object/public/${PRODUCT_IMAGES_BUCKET}/${path
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
}

/** The logged-in user, or null. Verified with Supabase, so it can be trusted. */
export async function getCurrentUser() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return data.user;
}

/** All products owned by the logged-in user, newest first. */
export async function getMyProducts(): Promise<Product[]> {
  const supabase = await createClient();
  const user = await getCurrentUser();
  if (!user) return [];
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });
  if (error) throw new Error("Could not load your products. Please refresh the page.");
  return data as Product[];
}

/** One product, only if the logged-in user owns it. */
export async function getMyProduct(id: string): Promise<Product | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const supabase = await createClient();
  const user = await getCurrentUser();
  if (!user) return null;
  const { data, error } = await supabase.from("products").select("*").eq("id", id).eq("user_id", user.id).maybeSingle();
  if (error) throw new Error("Could not load this product. Please refresh the page.");
  return data as Product | null;
}

/** A product for its public page. */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.from("products").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error("Could not load this page. Please try again.");
  return data as Product | null;
}
