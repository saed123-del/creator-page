/**
 * Reads the two public Supabase settings. These are SAFE to expose in the
 * browser: security comes from the Row Level Security rules in
 * supabase/schema.sql, not from hiding these values.
 */
export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to .env.local (see README.md).",
    );
  }
  return { url, key };
}

export const PRODUCT_IMAGES_BUCKET = "product-images";
