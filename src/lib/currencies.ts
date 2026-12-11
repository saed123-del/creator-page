/** Currencies offered in the product form. Add more here if needed (ISO 4217 codes). */
export const CURRENCIES = [
  { code: "USD", label: "US Dollar" },
  { code: "EUR", label: "Euro" },
  { code: "GBP", label: "British Pound" },
  { code: "SAR", label: "Saudi Riyal" },
  { code: "AED", label: "UAE Dirham" },
  { code: "KWD", label: "Kuwaiti Dinar" },
  { code: "QAR", label: "Qatari Riyal" },
  { code: "BHD", label: "Bahraini Dinar" },
  { code: "OMR", label: "Omani Rial" },
  { code: "JOD", label: "Jordanian Dinar" },
  { code: "EGP", label: "Egyptian Pound" },
  { code: "MAD", label: "Moroccan Dirham" },
  { code: "TRY", label: "Turkish Lira" },
  { code: "INR", label: "Indian Rupee" },
  { code: "PKR", label: "Pakistani Rupee" },
  { code: "NGN", label: "Nigerian Naira" },
  { code: "BRL", label: "Brazilian Real" },
  { code: "MXN", label: "Mexican Peso" },
  { code: "CAD", label: "Canadian Dollar" },
  { code: "AUD", label: "Australian Dollar" },
] as const;

export const CURRENCY_CODES = CURRENCIES.map((c) => c.code) as [string, ...string[]];
