import { Icon, Toggle, ToggleIcon } from '@poetic/ui'

export default function IconToggle() {
  return (
    <Toggle aria-label="Star deck" className="px-2">
      <ToggleIcon>
        <Icon name="star-fill" size={16} />
      </ToggleIcon>
    </Toggle>
  )
}
