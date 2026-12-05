import { Menu, MenuContent, MenuContextTrigger, MenuItem, MenuSeparator } from '@poetic/ui'
import { useState } from 'react'

export default function ContextMenu() {
  const [lastAction, setLastAction] = useState('idle')

  return (
    <div className="flex flex-col items-center gap-2">
      <Menu onAction={setLastAction}>
        <MenuContextTrigger
          tabIndex={0}
          className="flex h-28 w-64 items-center justify-center rounded-xl border border-dashed border-border-strong text-xs text-ink-muted"
        >
          Right-click, long-press, or Shift+F10
        </MenuContextTrigger>
        <MenuContent>
          <MenuItem value="copy">Copy</MenuItem>
          <MenuItem value="paste" disabled>
            Paste
          </MenuItem>
          <MenuSeparator />
          <MenuItem value="inspect">Inspect</MenuItem>
        </MenuContent>
      </Menu>
      <span className="font-mono text-[11px] text-ink-subtle">action: {lastAction}</span>
    </div>
  )
}
