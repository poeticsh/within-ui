import { PlayBanner, PLAY_HUES } from '@poetic/ui'

export default function Fields() {
  return (
    <div className="grid w-full grid-cols-2 gap-3">
      {PLAY_HUES.map((hue) => (
        <div key={hue} className="relative h-36 overflow-hidden rounded-xl">
          <PlayBanner hue={hue} pattern="swell" seed={hue} cols={24} rows={12} />
        </div>
      ))}
    </div>
  )
}
