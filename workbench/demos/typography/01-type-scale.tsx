export default function TypeScale() {
  return (
    <div className="grid w-full items-baseline gap-5 sm:grid-cols-3">
      <div>
        <div className="font-mono text-[10px] text-ink-subtle">Display · Recoleta 500–600 · 32px+</div>
        <p className="poetic-display mt-1.5 text-[2rem] text-ink">Quiet tactile craft.</p>
      </div>
      <div>
        <div className="font-mono text-[10px] text-ink-subtle">Headings &amp; Nav · Allo 600 · ROND 12</div>
        <p className="poetic-heading mt-1.5 text-lg text-ink">Clear hierarchy without serif clutter.</p>
      </div>
      <div>
        <div className="font-mono text-[10px] text-ink-subtle">Body &amp; Dense UI · Allo 400 · ROND 8</div>
        <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-pretty text-ink-muted">
          Restrained roundness grounds Recoleta and keeps dense software crisp and legible.
        </p>
      </div>
    </div>
  )
}
