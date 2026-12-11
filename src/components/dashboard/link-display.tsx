"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Shows the full link using this site's real address (works locally and when deployed). */
export function LinkDisplay({ path }: { path: string }) {
  const origin = useSyncExternalStore(subscribe, () => window.location.origin, () => "");
  const full = `${origin}${path}`.replace(/^https?:\/\//, "");
  return <p className="min-w-0 flex-1 truncate px-2 text-left font-medium text-ink">{full}</p>;
}
