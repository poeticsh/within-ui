import { useState } from 'react'
import { applyPoeticSeed, Button, FileUpload, seedHuesFromImage } from '@poetic/ui'

export default function ImageSeed() {
  const [hue, setHue] = useState<number | null>(null)
  const [status, setStatus] = useState('Drop a photo to re-tint the whole page from it.')

  async function onFiles(files: File[]) {
    const file = files[0]
    if (!file) return
    try {
      const hues = await seedHuesFromImage(file)
      setHue(applyPoeticSeed(hues?.[0] ?? null, { hue2: hues?.[1] }))
      setStatus(hues === null ? 'That image is greyscale, so the house colours stay.' : `Seed hues ${hues[0]}° and ${hues[1]}°`)
    } catch {
      setStatus('Could not read that image.')
    }
  }

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      <FileUpload
        accept="image/*"
        showList={false}
        prompt="Drop an image"
        browseLabel="Choose image"
        onValueChange={(files) => void onFiles(files)}
        className="w-full"
      />
      <div className="flex items-center gap-2">
        <span className="font-mono text-[11px] text-ink-subtle" aria-live="polite">
          {status}
        </span>
        {hue !== null && (
          <Button
            onClick={() => {
              setHue(applyPoeticSeed(null))
              setStatus('Back to the house colours.')
            }}
          >
            Reset
          </Button>
        )}
      </div>
    </div>
  )
}
