'use client'

export type DewTone = 'white' | 'accent' | 'success' | 'info' | 'danger' | 'warning'

export function DewLayers() {
  return (
    <>
      <span className="poetic-dew-l poetic-dew-face" aria-hidden="true" />
      <span className="poetic-dew-l poetic-dew-glass" aria-hidden="true" />
      <span className="poetic-dew-l poetic-dew-gloss" aria-hidden="true" />
      <span className="poetic-dew-l poetic-dew-sink" aria-hidden="true" />
    </>
  )
}
