/**
 * A visual example of a finished sales page, shown inside a phone frame on
 * the landing page. It is illustration only (not clickable), so the buttons
 * inside are drawn as <div>s rather than real buttons.
 */
export function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[330px]" aria-label="Example product sales page" role="img">
      <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-brand opacity-30 blur-3xl" />

      {/* floating stat chips */}
      <div className="animate-float absolute -left-16 top-24 z-10 hidden rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-lift backdrop-blur sm:block">
        <p className="text-[11px] text-ink-faint">Page views today</p>
        <p className="text-lg font-semibold">1,284</p>
      </div>
      <div className="animate-float absolute -right-12 bottom-28 z-10 hidden items-center gap-2 rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-lift backdrop-blur [animation-delay:1.5s] sm:flex">
        <span className="grid size-7 place-items-center rounded-full bg-[#25D366] text-xs text-white">✓</span>
        <p className="text-sm font-medium">New order</p>
      </div>

      <div className="card-glow rounded-[2.6rem] p-2.5 shadow-lift">
        <div className="overflow-hidden rounded-[2.1rem] bg-canvas">
          <div className="flex items-center justify-center py-2.5 font-mono text-[10px] text-ink-faint">
            creatorpage.com/p/amber-candle
          </div>

          <div className="relative aspect-[4/3.4] bg-gradient-to-br from-[#efe3d0] via-[#e8d5bb] to-[#d9bf9c]">
            <div className="absolute bottom-[18%] left-1/2 h-[46%] w-[34%] -translate-x-1/2 rounded-t-[40%] rounded-b-2xl bg-gradient-to-b from-[#fbf6ee] to-[#e9dcc8] shadow-[0_20px_30px_-10px_rgba(80,50,20,0.35)]" />
            <div className="absolute bottom-[62%] left-1/2 h-4 w-1 -translate-x-1/2 rounded-full bg-[#4a3b2a]" />
            <div className="absolute bottom-[66%] left-1/2 h-5 w-2.5 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#f59e0b] to-[#fde68a] blur-[1px]" />
            <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur">
              Physical product
            </span>
          </div>

          <div className="space-y-3 p-5">
            <div>
              <p className="font-display text-xl leading-tight">Amber Soy Candle</p>
              <p className="mt-1 text-xs text-ink-soft">Hand-poured, 45-hour burn, notes of amber & vanilla.</p>
            </div>
            <p className="text-xl font-semibold">$24.00</p>
            <div className="bg-brand flex h-10 items-center justify-center gap-2 rounded-full text-xs font-medium text-white">
              Order on WhatsApp
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-line bg-surface p-2.5">
              <div className="bg-brand grid size-8 place-items-center rounded-full text-xs font-semibold text-white">L</div>
              <div className="text-[11px] leading-tight">
                <p className="font-medium">Lina&apos;s Studio</p>
                <p className="text-ink-faint">@lina.makes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
