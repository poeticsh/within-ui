import { Separator, Switch } from '@poetic/ui'
import { useState } from 'react'

export default function Basic() {
  const [localFirst, setLocalFirst] = useState(true)
  const [quietMotion, setQuietMotion] = useState(false)

  return (
    <div className="w-full max-w-sm space-y-2.5">
      <label className="flex cursor-pointer items-center justify-between gap-3 text-xs">
        <span>
          <span className="block font-medium text-ink">Local-first sync</span>
          <span className="block text-[11px] text-ink-muted">Active primary fill & thumb</span>
        </span>
        <Switch checked={localFirst} onCheckedChange={setLocalFirst} />
      </label>
      <Separator />
      <label className="flex cursor-pointer items-center justify-between gap-3 text-xs">
        <span>
          <span className="block font-medium text-ink">Quiet motion</span>
          <span className="block text-[11px] text-ink-muted">Track contrast on surface</span>
        </span>
        <Switch checked={quietMotion} onCheckedChange={setQuietMotion} />
      </label>
    </div>
  )
}
