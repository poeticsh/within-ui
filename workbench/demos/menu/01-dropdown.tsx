import {
  Button,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@poetic/ui'
import { useState } from 'react'

export default function Dropdown() {
  const [pinned, setPinned] = useState(true)
  const [sort, setSort] = useState('due')
  const [lastAction, setLastAction] = useState('idle')

  return (
    <div className="flex items-center gap-3">
      <Menu onAction={setLastAction}>
        <MenuTrigger render={<Button variant="secondary" className="group" />}>
          <span>Deck actions</span>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 group-data-open:rotate-180"
            aria-hidden="true"
          >
            <path d="M4.5 6.5L8 10l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </MenuTrigger>
        <MenuContent>
          <MenuGroup>
            <MenuGroupLabel>Actions</MenuGroupLabel>
            <MenuItem value="rename" shortcut="mod+r">Rename</MenuItem>
            <MenuItem value="duplicate" shortcut="mod+d">Duplicate</MenuItem>
            <MenuCheckboxItem value="pin" checked={pinned} onCheckedChange={setPinned} closeOnSelect={false}>
              Pin to sidebar
            </MenuCheckboxItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuRadioGroup value={sort} onValueChange={setSort}>
            <MenuGroupLabel>Sort order</MenuGroupLabel>
            <MenuRadioItem value="due">Due first</MenuRadioItem>
            <MenuRadioItem value="alpha">Alphabetical</MenuRadioItem>
          </MenuRadioGroup>
          <MenuSeparator />
          <MenuItem value="delete" tone="danger">Delete deck</MenuItem>
        </MenuContent>
      </Menu>
      <span className="font-mono text-[11px] text-ink-subtle">action: {lastAction}</span>
    </div>
  )
}
