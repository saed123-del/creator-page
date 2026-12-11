/**
 * A visual example of a finished sales page, shown inside a phone frame on
 * the landing page. It is illustration only (not clickable), so the buttons
 * inside are drawn as <div>s rather than real buttons.
 */
export function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[320px]" aria-label="Example product sales page" role="img">
      {/* soft glow behind the phone */}
      <div className="absolute -inset-10 -z-10 rounded-full bg-accent/10 blur-3xl" />

      <div className="rounded-[2.5rem] border border-line bg-surface p-2.5 shadow-lift">
        <div className="overflow-hidden rounded-[2rem] bg-canvas">
          {/* fake browser bar */}
          <div className="flex items-center justify-center bg-surface py-2 text-[10px] text-ink-faint">
            creatorpage.com/p/amber-candle
          </div>

          {/* product "photo" drawn with gradients */}
          <div className="relative aspect-[4/3.4] bg-gradient-to-br from-[#efe3d0] via-[#e8d5bb] to-[#d9bf9c]">
            <div className="absolute bottom-[18%] left-1/2 h-[46%] w-[34%] -translate-x-1/2 rounded-t-[40%] rounded-b-2xl bg-gradient-to-b from-[#fbf6ee] to-[#e9dcc8] shadow-[0_20px_30px_-10px_rgba(80,50,20,0.35)]" />
            <div className="absolute bottom-[62%] left-1/2 h-4 w-1 -translate-x-1/2 rounded-full bg-[#4a3b2a]" />
            <div className="absolute bottom-[66%] left-1/2 h-5 w-2.5 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#f59e0b] to-[#fde68a] blur-[1px]" />
            <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-2.5 py-1 text-[10px] font-medium text-ink">
              Physical product
            </span>
          </div>

          <div className="space-y-3 p-5">
            <div>
              <p className="font-display text-2xl leading-tight text-ink">Amber Soy Candle</p>
              <p className="mt-1 text-xs text-ink-soft">Hand-poured, 45-hour burn, notes of amber & vanilla.</p>
            </div>
            <p className="text-xl font-semibold text-ink">$24.00</p>
            <div className="flex h-10 items-center justify-center gap-2 rounded-full bg-accent text-xs font-medium text-white">
              Order on WhatsApp
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-line bg-surface p-2.5">
              <div className="grid size-8 place-items-center rounded-full bg-accent-soft text-xs font-semibold text-accent">
                L
              </div>
              <div className="text-[11px] leading-tight">
                <p className="font-medium text-ink">Lina&apos;s Studio</p>
                <p className="text-ink-faint">@lina.makes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
