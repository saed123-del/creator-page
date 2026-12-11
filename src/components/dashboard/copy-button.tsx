"use client";

import { useState } from "react";
import { Button } from "../ui/button";

/** Copies the full public link (this site's address + /p/slug). */
export function CopyLinkButton({ path, variant = "secondary", size = "sm", label = "Copy link" }: {
  path: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  label?: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    const url = `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <Button variant={variant} size={size} onClick={copy} aria-live="polite">
      {status === "copied" ? "✓ Copied" : status === "failed" ? "Copy failed" : label}
    </Button>
  );
}
