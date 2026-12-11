"use client";

import { startTransition, useActionState, useEffect, useState } from "react";
import { CURRENCIES } from "@/lib/currencies";
import { prepareImage } from "@/lib/image";
import { createClient } from "@/lib/supabase/client";
import { PRODUCT_IMAGES_BUCKET } from "@/lib/supabase/env";
import type { FormState } from "@/lib/validation";
import { Button, ButtonLink } from "../ui/button";
import { Alert, Field, Input, inputClass } from "../ui/field";
import { ImagePicker } from "./image-picker";

export type ProductFormDefaults = Partial<Record<string, string>> & { image_url?: string };

type Props = {
  userId: string;
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  defaults?: ProductFormDefaults;
  submitLabel: string;
};

const PURCHASE_METHODS = [
  { value: "whatsapp", title: "WhatsApp order", body: "Customers message you with the order pre-written." },
  { value: "payment_link", title: "Payment link", body: "Send buyers to your checkout (Stripe, PayPal, Gumroad…)." },
  { value: "contact", title: "Direct contact", body: "Show your contact details and socials." },
] as const;

const PRODUCT_TYPES = [
  { value: "physical", title: "Physical product", body: "Clothing, beauty, accessories…" },
  { value: "digital", title: "Digital product", body: "Ebooks, templates, courses, files…" },
] as const;

function Choice({ name, value, title, body, checked, onChange }: {
  name: string; value: string; title: string; body: string; checked: boolean; onChange: (v: string) => void;
}) {
  return (
    <label
      className={`flex cursor-pointer flex-col gap-1 rounded-2xl border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
        checked ? "border-accent bg-accent-soft/60" : "border-line bg-surface hover:border-ink/25"
      }`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="sr-only" />
      <span className="flex items-center gap-2 text-sm font-semibold">
        <span className={`grid size-4 place-items-center rounded-full border ${checked ? "border-accent" : "border-ink-faint"}`}>
          {checked && <span className="size-2 rounded-full bg-accent" />}
        </span>
        {title}
      </span>
      <span className="pl-6 text-xs leading-relaxed text-ink-soft">{body}</span>
    </label>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[var(--radius-card)] border border-line bg-surface p-6 shadow-soft sm:p-8">
      <h2 className="mb-6 text-lg font-semibold">{title}</h2>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

export function ProductForm({ userId, action, defaults = {}, submitLabel }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const [imagePath, setImagePath] = useState(defaults.image_path ?? "");
  const [imageError, setImageError] = useState<string>();
  const [productType, setProductType] = useState(defaults.product_type ?? "physical");
  const [method, setMethod] = useState(defaults.purchase_method ?? "whatsapp");
  const [step, setStep] = useState<"idle" | "uploading" | "saving">("idle");

  // Free the memory used by the local preview when it changes.
  useEffect(() => () => { if (localPreview) URL.revokeObjectURL(localPreview); }, [localPreview]);

  const [state, formAction, pending] = useActionState<FormState, FormData>(async (prev, formData) => {
    setImageError(undefined);
    let path = imagePath;

    if (file) {
      setStep("uploading");
      try {
        const blob = await prepareImage(file);
        const newPath = `${userId}/${crypto.randomUUID()}.webp`;
        const { error } = await createClient()
          .storage.from(PRODUCT_IMAGES_BUCKET)
          .upload(newPath, blob, { contentType: "image/webp", cacheControl: "31536000" });
        if (error) throw error;
        path = newPath;
        setImagePath(newPath);
        setFile(null); // uploaded: don't upload again if the form needs fixing
      } catch (err) {
        console.error(err);
        setStep("idle");
        const message = "We couldn't upload your photo. Please try a JPG or PNG, or check your connection.";
        setImageError(message);
        return { ...prev, error: message, values: Object.fromEntries(formData) as Record<string, string> };
      }
    }

    setStep("saving");
    formData.set("image_path", path);
    const result = await action(prev, formData);
    setStep("idle");
    return result;
  }, {});

  // Hide a field's error as soon as the user starts fixing it.
  const [fixed, setFixed] = useState<{ state: FormState; names: Set<string> }>({ state, names: new Set() });
  const fixedNames = fixed.state === state ? fixed.names : new Set<string>();
  const markFixed = (name: string) => setFixed({ state, names: new Set(fixedNames).add(name) });

  const v = { ...defaults, ...state.values };
  const e = Object.fromEntries(
    Object.entries(state.fieldErrors ?? {}).filter(([name]) => !fixedNames.has(name)),
  ) as NonNullable<FormState["fieldErrors"]>;
  const previewUrl = localPreview ?? (imagePath === defaults.image_path ? defaults.image_url ?? null : null);
  const busyLabel = step === "uploading" ? "Uploading photo…" : "Saving…";

  return (
    <form
      noValidate
      className="space-y-6"
      onInput={(event) => {
        const name = (event.target as unknown as HTMLInputElement).name;
        if (name) markFixed(name);
      }}
      onChange={(event) => {
        const name = (event.target as unknown as HTMLInputElement).name;
        if (name) markFixed(name);
      }}
      onSubmit={(event) => {
        // Submit without React's automatic form reset, so everything the
        // user typed stays in place if a field needs fixing.
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
    >
      {state.error && <Alert>{state.error}</Alert>}

      <Section title="Your product">
        <ImagePicker
          previewUrl={previewUrl}
          error={imageError ?? e.image_path}
          onError={setImageError}
          onSelect={(f) => {
            setImageError(undefined);
            markFixed("image_path");
            setFile(f);
            setLocalPreview(URL.createObjectURL(f));
          }}
        />

        <Field label="Product name" htmlFor="name" error={e.name}>
          <Input id="name" name="name" defaultValue={v.name} maxLength={100} placeholder="e.g. Amber Soy Candle" invalid={!!e.name} />
        </Field>

        <Field label="Description" htmlFor="description" error={e.description} hint="What is it, who is it for, and why will they love it?">
          <textarea
            id="description"
            name="description"
            rows={5}
            maxLength={3000}
            defaultValue={v.description}
            placeholder="Hand-poured soy candle with notes of amber and vanilla. Burns for 45 hours…"
            aria-invalid={!!e.description || undefined}
            className={inputClass}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
          <Field label="Price" htmlFor="price" error={e.price}>
            <Input id="price" name="price" inputMode="decimal" defaultValue={v.price} placeholder="24.99" invalid={!!e.price} />
          </Field>
          <Field label="Currency" htmlFor="currency" error={e.currency}>
            <select id="currency" name="currency" defaultValue={v.currency ?? "USD"} className={inputClass}>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} · {c.label}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">Product type</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {PRODUCT_TYPES.map((t) => (
              <Choice key={t.value} name="product_type" {...t} checked={productType === t.value} onChange={setProductType} />
            ))}
          </div>
        </fieldset>
      </Section>

      <Section title="How people buy">
        <fieldset>
          <legend className="sr-only">Purchase method</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {PURCHASE_METHODS.map((m) => (
              <Choice key={m.value} name="purchase_method" {...m} checked={method === m.value} onChange={setMethod} />
            ))}
          </div>
        </fieldset>

        <Field
          label="WhatsApp number"
          htmlFor="whatsapp_number"
          optional={method !== "whatsapp"}
          error={e.whatsapp_number}
          hint="Include your country code, e.g. +966 50 123 4567."
        >
          <Input id="whatsapp_number" name="whatsapp_number" type="tel" inputMode="tel" defaultValue={v.whatsapp_number} placeholder="+966 50 123 4567" invalid={!!e.whatsapp_number} />
        </Field>

        <Field
          label="Payment or checkout link"
          htmlFor="checkout_url"
          optional={method !== "payment_link"}
          error={e.checkout_url}
          hint="Where buyers pay, e.g. your Stripe, PayPal or Gumroad link."
        >
          <Input id="checkout_url" name="checkout_url" type="url" inputMode="url" defaultValue={v.checkout_url} placeholder="https://buy.stripe.com/…" invalid={!!e.checkout_url} />
        </Field>

        <Field label="Contact email" htmlFor="contact_email" optional error={e.contact_email}>
          <Input id="contact_email" name="contact_email" type="email" inputMode="email" defaultValue={v.contact_email} placeholder="hello@yourbrand.com" invalid={!!e.contact_email} />
        </Field>
      </Section>

      <Section title="About you">
        <Field label="Seller or brand name" htmlFor="seller_name" error={e.seller_name}>
          <Input id="seller_name" name="seller_name" defaultValue={v.seller_name} maxLength={80} placeholder="Lina's Studio" invalid={!!e.seller_name} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Instagram" htmlFor="instagram_url" optional error={e.instagram_url}>
            <Input id="instagram_url" name="instagram_url" defaultValue={v.instagram_url} placeholder="instagram.com/yourname" invalid={!!e.instagram_url} />
          </Field>
          <Field label="TikTok" htmlFor="tiktok_url" optional error={e.tiktok_url}>
            <Input id="tiktok_url" name="tiktok_url" defaultValue={v.tiktok_url} placeholder="tiktok.com/@yourname" invalid={!!e.tiktok_url} />
          </Field>
          <Field label="YouTube" htmlFor="youtube_url" optional error={e.youtube_url}>
            <Input id="youtube_url" name="youtube_url" defaultValue={v.youtube_url} placeholder="youtube.com/@yourname" invalid={!!e.youtube_url} />
          </Field>
          <Field label="Website" htmlFor="website_url" optional error={e.website_url}>
            <Input id="website_url" name="website_url" defaultValue={v.website_url} placeholder="yourbrand.com" invalid={!!e.website_url} />
          </Field>
        </div>
      </Section>

      <div className="sticky bottom-0 -mx-5 flex items-center justify-end gap-3 border-t border-line bg-canvas/90 px-5 py-4 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0">
        <ButtonLink href="/dashboard" variant="ghost">Cancel</ButtonLink>
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? busyLabel : submitLabel}
        </Button>
      </div>
    </form>
  );
}
