import { PixelIcon, type PixelName } from './lib/pixel'

const ROWS: { icon: PixelName; label: string }[] = [
  { icon: 'document', label: 'Summarize the meeting notes' },
  { icon: 'search', label: 'Find every mention of pricing' },
  { icon: 'upload', label: 'Import a deck from a file' },
]

const TAGS: { icon: PixelName; label: string }[] = [
  { icon: 'settings', label: 'Workspace settings' },
  { icon: 'sun', label: 'Paper' },
  { icon: 'moon', label: 'Ink' },
]

export default function InContext() {
  return (
    <div className="flex max-w-md flex-col gap-4 text-ink">
      <ul className="flex flex-col gap-1 rounded-xl border border-border bg-surface p-2">
        {ROWS.map(({ icon, label }) => (
          <li key={label} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-base hover:bg-surface-subtle">
            <PixelIcon name={icon} size={32} />
            {label}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {TAGS.map(({ icon, label }) => (
          <span key={label} className="flex items-center gap-2.5 border border-border bg-surface px-3 py-2 text-lg">
            <PixelIcon name={icon} size={32} />
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
