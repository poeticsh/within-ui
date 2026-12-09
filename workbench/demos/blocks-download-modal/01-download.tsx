import { Button, Icon, PoeticAppIcon } from '@poetic/ui'
import { DownloadModal } from '@poetic/ui/blocks'
import { useState } from 'react'

export default function DownloadModalDemo() {
  const [status, setStatus] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col items-center gap-3 py-6">
      <DownloadModal
        open={open}
        onOpenChange={setOpen}
        trigger={
          <Button variant="primary" size="md" className="rounded-full px-5">
            <Icon name="download" size={15} />
            Download for macOS
          </Button>
        }
        backdrop="harbor"
        imageSrc="/paintings/moret-bridge.jpg"
        appIcon={<PoeticAppIcon className="h-9 w-9" />}
        lead="Download for macOS."
        description="Leave your email to hear when there’s a new version, or download without it."
        finePrint="Optional · we’ll email you when there’s a new release, nothing else. Unsubscribe anytime."
        primaryLabel="Download"
        skipLabel="Download without email"
        onDownload={(email) => {
          setStatus(email ? `Started download and subscribed ${email}.` : 'Started direct download.')
          setOpen(false)
        }}
      />
      {status && <p className="text-[12.5px] text-ink-muted">{status}</p>}
    </div>
  )
}
