/** "24" + "USD" → "$24.00". Falls back gracefully for unusual currencies. */
export function formatPrice(price: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(price);
  } catch {
    return `${price.toFixed(2)} ${currency}`;
  }
}

export function formatNumber(n: number) {
  return new Intl.NumberFormat("en-US").format(n);
}
