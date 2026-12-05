import { useState } from 'react'
import { applyPoeticSeed, Button, FileUpload, seedHueFromImage } from '@poetic/ui'

export default function ImageSeed() {
  const [hue, setHue] = useState<number | null>(null)
  const [status, setStatus] = useState('Drop a photo to re-tint the whole page from it.')

  async function onFiles(files: File[]) {
    const file = files[0]
    if (!file) return
    try {
      const seed = await seedHueFromImage(file)
      setHue(applyPoeticSeed(seed))
      setStatus(seed === null ? 'That image is greyscale, so the house colours stay.' : `Seed hue ${seed}°`)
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
