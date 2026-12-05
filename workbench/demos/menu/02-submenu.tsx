import {
  Button,
  Menu,
  MenuContent,
  MenuItem,
  MenuItemIcon,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
  Icon,
} from '@poetic/ui'
import { useState } from 'react'

export default function Submenu() {
  const [lastAction, setLastAction] = useState('idle')

  return (
    <div className="flex items-center gap-3">
      <Menu onAction={setLastAction}>
        <MenuTrigger render={<Button variant="secondary" />}>Card</MenuTrigger>
        <MenuContent>
          <MenuItem value="edit" shortcut="mod+e">
            <MenuItemIcon>
              <Icon name="pencil" size={14} />
            </MenuItemIcon>
            Edit
          </MenuItem>
          <MenuSub>
            <MenuSubTrigger>
              <MenuItemIcon>
                <Icon name="deck" size={14} />
              </MenuItemIcon>
              Move to deck
            </MenuSubTrigger>
            <MenuSubContent>
              <MenuItem value="move:algorithms">Algorithms</MenuItem>
              <MenuItem value="move:systems">Systems</MenuItem>
              <MenuItem value="move:chemistry">Chemistry</MenuItem>
            </MenuSubContent>
          </MenuSub>
          <MenuSeparator />
          <MenuItem value="delete" tone="danger">
            <MenuItemIcon>
              <Icon name="delete" size={14} />
            </MenuItemIcon>
            Delete
          </MenuItem>
        </MenuContent>
      </Menu>
      <span className="font-mono text-[11px] text-ink-subtle">action: {lastAction}</span>
    </div>
  )
}
