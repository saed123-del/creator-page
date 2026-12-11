import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-ink">
      <span className="grid size-7 place-items-center rounded-lg bg-accent text-sm text-white">C</span>
      Creator Page
    </Link>
  );
}
