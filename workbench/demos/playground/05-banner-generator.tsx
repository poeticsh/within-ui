import {
  Button,
  Input,
  PLAY_BANNER_PATTERNS,
  PLAY_HUES,
  PlayBanner,
  type PlayBannerPattern,
  type PlayHue,
} from '@poetic/ui'
import { useState } from 'react'

export default function BannerGenerator() {
  const [seed, setSeed] = useState('cs-186-databases')
  const [hue, setHue] = useState<PlayHue | 'auto'>('auto')
  const [pattern, setPattern] = useState<PlayBannerPattern | 'auto'>('auto')

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Input
          className="w-56"
          value={seed}
          onValueChange={setSeed}
          placeholder="Seed…"
          aria-label="Banner seed"
        />
        <div className="flex flex-wrap gap-1">
          {(['auto', ...PLAY_HUES] as const).map((h) => (
            <Button
              key={h}
              size="xs"
              variant={hue === h ? 'primary' : 'pill'}
              onClick={() => setHue(h)}
            >
              {h}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          {(['auto', ...PLAY_BANNER_PATTERNS] as const).map((p) => (
            <Button
              key={p}
              size="xs"
              variant={pattern === p ? 'primary' : 'pill'}
              onClick={() => setPattern(p)}
            >
              {p}
            </Button>
          ))}
        </div>
      </div>

      <div className="h-28 w-full overflow-hidden rounded-xl shadow-card">
        <PlayBanner
          seed={seed || 'poetic'}
          hue={hue === 'auto' ? undefined : hue}
          pattern={pattern === 'auto' ? undefined : pattern}
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        {PLAY_BANNER_PATTERNS.map((p, i) => (
          <div key={p} className="flex flex-col gap-1.5">
            <div className="h-20 overflow-hidden rounded-xl shadow-card">
              <PlayBanner
                seed={`${seed}-${p}`}
                hue={PLAY_HUES[i % PLAY_HUES.length]}
                pattern={p}
              />
            </div>
            <span className="font-mono text-[10px] text-ink-subtle">{p}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
