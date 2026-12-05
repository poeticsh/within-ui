import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@poetic/ui'

export default function Disabled() {
  return (
    <div className="flex gap-3">
      <Select defaultValue="paper" disabled>
        <SelectLabel className="sr-only">Disabled select</SelectLabel>
        <SelectTrigger className="w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="paper">Paper</SelectItem>
        </SelectContent>
      </Select>
      <Select placeholder="One option disabled">
        <SelectLabel className="sr-only">Select with a disabled option</SelectLabel>
        <SelectTrigger className="w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="paper">Paper</SelectItem>
          <SelectItem value="ink" disabled>Ink (locked)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
