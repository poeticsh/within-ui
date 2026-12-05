import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator } from '@poetic/ui'

export default function ToolbarExample() {
  return (
    <Toolbar aria-label="Browser">
      <ToolbarGroup aria-label="History">
        <ToolbarButton>Back</ToolbarButton>
        <ToolbarButton>Forward</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarInput aria-label="Find in deck" placeholder="Find…" />
      <ToolbarSeparator />
      <ToolbarLink href="#/toolbar">Help</ToolbarLink>
    </Toolbar>
  )
}
