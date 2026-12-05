import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue, SettingRow, SettingSection, Switch } from '@poetic/ui'

export default function Section() {
  return (
    <SettingSection title="Review" description="How daily reviews are scheduled." className="w-full max-w-md">
      <SettingRow
        title="Bury siblings"
        description="Hold related cards until tomorrow."
        control={<Switch aria-label="Bury siblings" defaultChecked />}
      />
      <SettingRow title="New cards per day">
        <Select defaultValue="20">
          <SelectLabel className="sr-only">New cards per day</SelectLabel>
          <SelectTrigger className="w-24">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="20">20</SelectItem>
            <SelectItem value="50">50</SelectItem>
          </SelectContent>
        </Select>
      </SettingRow>
    </SettingSection>
  )
}
