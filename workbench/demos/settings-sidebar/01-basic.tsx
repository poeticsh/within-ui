import {
  Badge,
  SettingsSidebar,
  SettingsSidebarGroup,
  SettingsSidebarItem,
  SettingsSidebarNav,
  SettingsSidebarPanel,
} from '@poetic/ui'

const PANEL = 'flex-1 rounded-xl border border-border bg-surface-subtle p-4 text-xs leading-relaxed text-ink-muted'

export default function Basic() {
  return (
    <SettingsSidebar defaultValue="general" className="w-full">
      <SettingsSidebarNav aria-label="Settings sections" className="w-44">
        <SettingsSidebarGroup label="Workspace">
          <SettingsSidebarItem value="general">General</SettingsSidebarItem>
          <SettingsSidebarItem value="scheduling" trailing={<Badge size="xs">FSRS</Badge>}>
            Scheduling
          </SettingsSidebarItem>
        </SettingsSidebarGroup>
        <SettingsSidebarGroup label="Account" divided>
          <SettingsSidebarItem value="profile">Profile</SettingsSidebarItem>
        </SettingsSidebarGroup>
      </SettingsSidebarNav>
      <SettingsSidebarPanel value="general" className={PANEL}>
        General workspace preferences: Paper/Ink polarity, keyboard shortcuts, and audio cues.
      </SettingsSidebarPanel>
      <SettingsSidebarPanel value="scheduling" className={PANEL}>
        FSRS target retention, daily new/review limits, and sibling burying.
      </SettingsSidebarPanel>
      <SettingsSidebarPanel value="profile" className={PANEL}>
        Connected devices, CLI sessions, and collection exports.
      </SettingsSidebarPanel>
    </SettingsSidebar>
  )
}
