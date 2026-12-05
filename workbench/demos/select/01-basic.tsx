import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@poetic/ui'

export default function Basic() {
  return (
    <Select placeholder="Select a palette">
      <div className="flex w-56 flex-col gap-1.5">
        <SelectLabel>Palette</SelectLabel>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
      </div>
      <SelectContent>
        <SelectItem value="paper">Paper Monochrome</SelectItem>
        <SelectItem value="ink">Ink High-Contrast</SelectItem>
        <SelectItem value="split">Dual Polarity</SelectItem>
      </SelectContent>
    </Select>
  )
}
