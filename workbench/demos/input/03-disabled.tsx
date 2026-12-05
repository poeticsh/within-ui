import { Input, SearchInput } from '@poetic/ui'

export default function Disabled() {
  return (
    <div className="grid w-full max-w-md gap-2.5">
      <Input aria-label="Disabled input" defaultValue="Read only for now" disabled />
      <SearchInput aria-label="Disabled search" placeholder="Search…" disabled />
    </div>
  )
}
