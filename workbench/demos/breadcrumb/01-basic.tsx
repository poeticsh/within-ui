import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@poetic/ui'
import { useState } from 'react'

export default function Basic() {
  const [pressed, setPressed] = useState('none')

  return (
    <div className="flex flex-col items-center gap-2">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asButton onPress={() => setPressed('Decks')}>Decks</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asButton onPress={() => setPressed('Systems')}>Systems</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Raft Consensus</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <span className="font-mono text-[11px] text-ink-subtle">pressed: {pressed}</span>
    </div>
  )
}
