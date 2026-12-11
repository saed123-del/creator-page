import { z } from "zod";
import { CURRENCY_CODES } from "./currencies";

/** Empty text box → null, otherwise trimmed text. */
const optionalText = z
  .string()
  .trim()
  .transform((v) => (v === "" ? null : v));

/** Accepts "instagram.com/me" or "https://instagram.com/me" and stores a full https:// link. */
const optionalUrl = (label: string) =>
  optionalText
    .transform((v) => (v && !/^https?:\/\//i.test(v) ? `https://${v}` : v))
    .refine(
      (v) => {
        if (v === null) return true;
        try {
          const u = new URL(v);
          return u.hostname.includes(".") && v.length <= 500;
        } catch {
          return false;
        }
      },
      { message: `Enter a valid ${label} link` },
    );

export const productSchema = z
  .object({
    name: z.string().trim().min(2, "Give your product a name (at least 2 characters)").max(100, "Keep the name under 100 characters"),
    description: z
      .string()
      .trim()
      .min(10, "Add a short description (at least 10 characters)")
      .max(3000, "Keep the description under 3,000 characters"),
    price: z
      .string()
      .trim()
      .min(1, "Enter a price")
      .transform((v) => Number(v.replace(",", ".")))
      .refine((n) => Number.isFinite(n), "Enter a price as a number, like 24.99")
      .refine((n) => n >= 0, "Price can't be negative")
      .refine((n) => n < 10_000_000_000, "That price is too large")
      .transform((n) => Math.round(n * 100) / 100),
    currency: z.enum(CURRENCY_CODES, { message: "Choose a currency" }),
    product_type: z.enum(["physical", "digital"], { message: "Choose a product type" }),
    purchase_method: z.enum(["whatsapp", "payment_link", "contact"], { message: "Choose how people buy" }),
    whatsapp_number: optionalText
      .transform((v) => (v ? v.replace(/[^\d]/g, "") : null))
      .refine((v) => v === null || (v.length >= 7 && v.length <= 15), {
        message: "Enter the full number with country code, like +966 50 123 4567",
      }),
    checkout_url: optionalUrl("checkout"),
    contact_email: optionalText.refine((v) => v === null || z.email().safeParse(v).success, {
      message: "Enter a valid email address",
    }),
    seller_name: z.string().trim().min(2, "Enter your name or brand (at least 2 characters)").max(80, "Keep it under 80 characters"),
    instagram_url: optionalUrl("Instagram"),
    tiktok_url: optionalUrl("TikTok"),
    youtube_url: optionalUrl("YouTube"),
    website_url: optionalUrl("website"),
    image_path: z.string().trim().min(1, "Add a product photo"),
  })
  .superRefine((data, ctx) => {
    if (data.purchase_method === "whatsapp" && !data.whatsapp_number) {
      ctx.addIssue({ code: "custom", path: ["whatsapp_number"], message: "Add your WhatsApp number so customers can order" });
    }
    if (data.purchase_method === "payment_link" && !data.checkout_url) {
      ctx.addIssue({ code: "custom", path: ["checkout_url"], message: "Add the link where customers pay" });
    }
    if (data.purchase_method === "contact" && !data.whatsapp_number && !data.contact_email && !data.instagram_url && !data.tiktok_url && !data.website_url && !data.youtube_url) {
      ctx.addIssue({
        code: "custom",
        path: ["contact_email"],
        message: "Add at least one way to reach you: WhatsApp, email or a social link",
      });
    }
  });

export type ProductInput = z.output<typeof productSchema>;

/** The state returned to the form after submitting. */
export type FormState = {
  error?: string;
  fieldErrors?: Partial<Record<keyof ProductInput, string>>;
  values?: Record<string, string>;
};

export const authSchema = z.object({
  email: z.email("Enter a valid email address").trim().toLowerCase(),
  password: z.string().min(8, "Use at least 8 characters"),
});
