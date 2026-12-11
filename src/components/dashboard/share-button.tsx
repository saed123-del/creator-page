"use client";

import { useState } from "react";
import { Button } from "../ui/button";

/**
 * On phones this opens the built-in share sheet (Instagram, WhatsApp…).
 * Where that isn't available (most computers) it shows share links instead.
 */
export function ShareButton({ path, title }: { path: string; title: string }) {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState("");

  async function share() {
    const fullUrl = `${window.location.origin}${path}`;
    setUrl(fullUrl);
    if (navigator.share) {
      try {
        await navigator.share({ title, text: title, url: fullUrl });
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return; // user closed the sheet
      }
    }
    setOpen((o) => !o);
  }

  const text = encodeURIComponent(`${title} ${url}`);
  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${text}` },
    { name: "X", href: `https://x.com/intent/post?text=${text}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { name: "Telegram", href: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}` },
  ];

  return (
    <div className="relative">
      <Button variant="secondary" onClick={share} aria-expanded={open}>
        Share
      </Button>
      {open && (
        <div className="absolute left-1/2 top-full z-20 mt-2 w-48 -translate-x-1/2 rounded-2xl border border-line bg-surface p-2 shadow-lift">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-2 text-sm hover:bg-canvas"
            >
              Share on {l.name}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
