import { useEffect, useState } from 'react'

const EDITOR = 'http://127.0.0.1:8048/'

export function PixelEditor() {
  const [up, setUp] = useState(false)

  useEffect(() => {
    if (up) return
    // An opaque no-cors response still means the server answered; a refused connection rejects.
    const ping = () => fetch(EDITOR, { mode: 'no-cors' }).then(() => setUp(true), () => {})
    ping()
    const id = setInterval(ping, 2000)
    return () => clearInterval(id)
  }, [up])

  if (!up)
    return (
      <div className="mx-auto flex max-w-md flex-col gap-2 p-8 text-sm text-ink-muted">
        <p>Start the editor and it opens here:</p>
        <code className="rounded-md border border-border bg-surface-subtle px-3 py-2 font-mono text-[12px] text-ink">
          bun run pixel
        </code>
      </div>
    )

  return <iframe src={EDITOR} title="Pixel editor" className="block h-[calc(100vh-53px)] w-full" />
}
