import { ButtonLink } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-display text-5xl">Page not found</p>
      <p className="mt-3 max-w-sm text-ink-soft">This product page doesn&apos;t exist or was removed by the seller.</p>
      <ButtonLink href="/" className="mt-8">Make your own product page</ButtonLink>
    </div>
  );
}
