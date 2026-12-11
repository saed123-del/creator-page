"use client";

import { useState, useTransition } from "react";
import { deleteProduct } from "@/app/dashboard/actions";
import { Button } from "../ui/button";

/** Two-step delete: first click asks "Are you sure?", second click deletes. */
export function DeleteButton({ productId, productName }: { productId: string; productName: string }) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  if (!confirming) {
    return (
      <Button variant="ghost" size="sm" className="text-danger hover:bg-danger-soft hover:text-danger" onClick={() => setConfirming(true)}>
        Delete
      </Button>
    );
  }

  return (
    <div className="flex w-full flex-wrap items-center gap-2 rounded-xl bg-danger-soft p-2 text-sm">
      <span className="px-1 text-danger">Delete “{productName}” for good?</span>
      <div className="ml-auto flex gap-2">
        <Button variant="ghost" size="sm" onClick={() => setConfirming(false)} disabled={pending}>
          Cancel
        </Button>
        <Button
          variant="danger"
          size="sm"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              const result = await deleteProduct(productId);
              if (result.error) setError(result.error);
            })
          }
        >
          {pending ? "Deleting…" : "Yes, delete"}
        </Button>
      </div>
      {error && <p className="w-full px-1 text-danger">{error}</p>}
    </div>
  );
}
