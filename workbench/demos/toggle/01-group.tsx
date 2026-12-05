import { Toggle, ToggleGroup } from '@poetic/ui'
import { useState } from 'react'

export default function Group() {
  const [tags, setTags] = useState(['paper', 'tactile'])

  return (
    <ToggleGroup multiple aria-label="Traits" value={tags} onValueChange={setTags}>
      <Toggle value="paper">Paper</Toggle>
      <Toggle value="tactile">Tactile</Toggle>
      <Toggle value="mono">Mono</Toggle>
      <Toggle value="local">Local</Toggle>
    </ToggleGroup>
  )
}
