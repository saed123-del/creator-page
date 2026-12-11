"use client";

import { useRef } from "react";
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_BYTES } from "@/lib/image";

type Props = {
  previewUrl: string | null;
  onSelect: (file: File) => void;
  onError: (message: string) => void;
  error?: string;
};

/** Big, friendly photo picker with a preview. */
export function ImagePicker({ previewUrl, onSelect, onError, error }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFiles(files: FileList | null) {
    const file = files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || (file.type && !ACCEPTED_IMAGE_TYPES.includes(file.type))) {
      onError("Please choose a JPG, PNG or WebP photo.");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      onError("That photo is larger than 15 MB. Please choose a smaller one.");
      return;
    }
    onSelect(file);
  }

  return (
    <div>
      <span className="mb-2 block text-sm font-medium text-ink">Product photo</span>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        aria-describedby={error ? "image-error" : undefined}
        className={`group relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed bg-canvas transition-colors hover:border-accent/60 focus-visible:outline-2 focus-visible:outline-accent ${
          error ? "border-danger/60" : "border-line"
        }`}
      >
        {previewUrl ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- local preview of a file not yet uploaded */}
            <img src={previewUrl} alt="Selected product photo" className="absolute inset-0 size-full object-cover" />
            <span className="absolute bottom-3 right-3 rounded-full bg-surface/95 px-4 py-2 text-sm font-medium text-ink shadow-soft">
              Change photo
            </span>
          </>
        ) : (
          <span className="flex flex-col items-center gap-3 px-6 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-accent-soft text-2xl text-accent">+</span>
            <span className="font-medium text-ink">Add a photo</span>
            <span className="text-sm text-ink-faint">Tap to choose, or drag a photo here. JPG, PNG or WebP.</span>
          </span>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = "";
        }}
      />
      {error && (
        <p id="image-error" className="mt-2 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
