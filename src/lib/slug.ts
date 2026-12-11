/**
 * Builds the unique part of a product URL: "Amber Soy Candle" → "amber-soy-candle-k3x9".
 * The short random ending means two sellers can use the same product name.
 */
export function makeSlug(name: string) {
  const base =
    name
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "") // strip accents: é → e
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60)
      .replace(/-+$/g, "") || "product"; // e.g. names written only in Arabic

  const alphabet = "abcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(5));
  const suffix = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `${base}-${suffix}`;
}
