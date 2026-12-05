'use client'

import { useEffect, useRef, useState } from 'react'
import { DitherShader, type DitherShaderProps } from '../lib/dither/shader'
import type { DitherColor } from '../lib/dither/tokens'

const TIDE_FIELD = `
float field(vec2 uv, vec2 res, float t) {
  float x = uv.x * res.x / res.y;
  float swell = sin(x * 3.1 + t * 0.55) * 0.025 + snoise(vec2(x * 1.4, t * 0.08)) * 0.035;
  float depth = uv.y - (tideLevel + swell);
  return 1.0 - smoothstep(0.0, tideShore, depth);
}
`

export interface TideFieldProps
  extends Omit<DitherShaderProps, 'field' | 'uniforms' | 'matrix' | 'palette' | 'levels'> {
  level?: number | undefined
  shore?: number | undefined
  ink?: DitherColor | undefined
  paper?: DitherColor | undefined
}

function useScopedTheme() {
  const ref = useRef<HTMLSpanElement>(null)
  const [theme, setTheme] = useState('')
  useEffect(() => {
    const host = ref.current?.closest('[data-theme]') ?? document.documentElement
    const read = () => setTheme(host.getAttribute('data-theme') ?? '')
    read()
    const observer = new MutationObserver(read)
    observer.observe(host, { attributeFilter: ['data-theme'], attributes: true })
    return () => observer.disconnect()
  }, [])
  return [ref, theme] as const
}

export function TideField({
  level = 0.3,
  shore = 0.35,
  ink = '--dither-ink',
  paper = '--dither-paper',
  cell = 4,
  speed = 1,
  ...props
}: TideFieldProps) {
  const [probe, theme] = useScopedTheme()
  return (
    <>
      <span ref={probe} hidden />
      <DitherShader
        key={theme}
        {...props}
        cell={cell}
        speed={speed}
        matrix="bayer4"
        field={TIDE_FIELD}
        palette={[paper, ink]}
        uniforms={{
          tideLevel: Math.min(1, Math.max(0, level)),
          tideShore: Math.max(0.02, shore),
        }}
      />
    </>
  )
}
