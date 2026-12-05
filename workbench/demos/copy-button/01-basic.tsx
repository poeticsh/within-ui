import { CopyButton } from '@poetic/ui'

export default function Basic() {
  return (
    <div className="flex items-center gap-2">
      <code className="rounded-md bg-well px-2 py-1 font-mono text-xs text-ink">bun add @poetic/ui</code>
      <CopyButton value="bun add @poetic/ui" />
    </div>
  )
}
