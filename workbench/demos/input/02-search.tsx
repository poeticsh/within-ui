import { SearchInput } from '@poetic/ui'
import { useState } from 'react'

export default function Search() {
  const [search, setSearch] = useState('')

  return (
    <SearchInput
      aria-label="Search workbench"
      value={search}
      onValueChange={setSearch}
      placeholder="Search tokens, components, or states…"
      shortcut="⌘K"
      className="w-full max-w-md"
    />
  )
}
