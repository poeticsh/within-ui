import { Button } from '@poetic/ui'

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 900))

export default function Pending() {
  return (
    <Button variant="secondary" pendingAnnouncement="Saving" onClick={wait}>
      <span data-show="idle">Save</span>
      <span data-show="pending">Saving…</span>
    </Button>
  )
}
