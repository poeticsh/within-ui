import { PoeticAppIcon } from '@poetic/ui'

export default function AppIcons() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-end gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#080808] shadow-card">
          <PoeticAppIcon className="h-8 text-[#fafafa]" />
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/10 bg-[#fafafa] shadow-card">
          <PoeticAppIcon className="h-7 text-[#171717]" />
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
          <PoeticAppIcon className="h-[22px] text-primary-fg" />
        </div>
        <div className="flex h-6 w-6 items-center justify-center rounded border border-border bg-surface">
          <PoeticAppIcon className="h-4 text-ink" />
        </div>
      </div>
      <div className="flex items-center gap-2 font-mono text-[10px] text-ink-subtle">
        <span>min 16px mark · 20px wordmark</span>
        <span>·</span>
        <a href="/brand/poetic-favicon.svg" download className="underline decoration-border-strong underline-offset-2 hover:text-ink">
          favicon.svg
        </a>
      </div>
    </div>
  )
}
