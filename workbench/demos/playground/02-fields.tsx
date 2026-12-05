import { BlockField } from './lib/block-field'

const HUES = ['vermilion', 'moss', 'clay', 'ochre'] as const

export default function Fields() {
  return (
    <div className="grid w-full grid-cols-2 gap-3">
      {HUES.map((hue) => (
        <div key={hue} className="relative h-36 overflow-hidden rounded-xl">
          <BlockField hue={hue} />
        </div>
      ))}
    </div>
  )
}
