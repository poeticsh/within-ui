import { RichEditor, type RichEditorVariant } from '@poetic/ui/editor'

const VARIANTS: RichEditorVariant[] = ['well', 'canvas', 'mono', 'code']

export default function Variants() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-2">
      {VARIANTS.map((variant) => (
        <div key={variant} className="space-y-1">
          <span className="font-mono text-[10px] text-ink-subtle">{variant}</span>
          <RichEditor aria-label={`${variant} editor`} variant={variant} placeholder={`The ${variant} variant…`} />
        </div>
      ))}
    </div>
  )
}
