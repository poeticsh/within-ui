import { PIXEL_NAMES, PixelIcon } from '../icon/lib/pixel'
import { BlockField, STICKER } from './lib/block-field'

const SPOTS = [
  [8, 18, -8], [30, 12, 6], [52, 24, -4], [74, 14, 10], [16, 58, 5], [40, 62, -10], [64, 56, 4], [84, 64, -6],
]

export default function StickerBoard() {
  return (
    <div className="relative h-64 w-full overflow-hidden rounded-2xl">
      <BlockField hue="moss" cols={28} rows={14} />
      {SPOTS.map(([left, top, turn], i) => (
        <span key={i} className="absolute" style={{ left: `${left}%`, top: `${top}%`, rotate: `${turn}deg`, ...STICKER }}>
          <PixelIcon name={PIXEL_NAMES[i % PIXEL_NAMES.length]!} size={48} />
        </span>
      ))}
    </div>
  )
}
