import { PixelIcon, type PixelName } from '../icon/lib/pixel'
import { BlockField } from './lib/block-field'

const ROWS: { icon: PixelName; label: string }[] = [
  { icon: 'document', label: 'Summarize the meeting notes' },
  { icon: 'search', label: 'Find every mention of pricing' },
  { icon: 'upload', label: 'Import a deck from a file' },
]

// The UI stays paper-calm; the playground lives behind it.
export default function CalmOnLoud() {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl px-10 py-12">
      <BlockField hue="vermilion" cols={32} rows={14} />
      <div className="relative mx-auto flex max-w-md flex-col gap-3 text-ink">
        <div className="flex items-center gap-3 rounded-xl bg-surface p-2 pl-4 shadow-card">
          <span className="flex-1 text-base text-ink-subtle">What would you like to do today?</span>
          <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-fg">↑</span>
        </div>
        <ul className="flex flex-col gap-1 rounded-xl bg-surface p-2 shadow-card">
          {ROWS.map(({ icon, label }) => (
            <li key={label} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-base hover:bg-surface-subtle">
              <PixelIcon name={icon} size={32} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
