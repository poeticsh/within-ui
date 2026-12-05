'use client'

import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { cn } from '../cn'
import { readDitherCell, resolveColor, subscribeToTheme } from './color'
import { getThresholdMap, type DitherMatrix, type ThresholdMap } from './matrices'
import { useFrameLoop, useInView, usePrefersReducedMotion } from './motion'
import { cssColor, DEFAULT_PALETTE, type DitherPalette, type Rgba } from './tokens'

export type ShaderUniformValue =
  | number
  | readonly [number, number]
  | readonly [number, number, number]
  | readonly [number, number, number, number]

export type DitherUniforms = Readonly<Record<string, ShaderUniformValue>>
export type DitherShaderState = 'fallback' | 'running' | 'paused' | 'static'

const GLSL_HELPERS = `
float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 dither_permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy)), x0 = v - i + dot(i, C.xx), i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1; i = mod(i, 289.0);
  vec3 p = dither_permute(dither_permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0); m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0, h = abs(x) - 0.5, a0 = x - floor(x + 0.5);
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g; g.x = a0.x * x0.x + h.x * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
float fbm(vec2 p) {
  float sum = 0.0, amp = 0.5; mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) { sum += amp * snoise(p); p = rot * p * 2.02 + vec2(11.3, 4.7); amp *= 0.5; }
  return clamp(0.5 + 0.5 * sum / 0.9375, 0.0, 1.0);
}
vec4 dither_paletteEntry(float idx) { return texture2D(u_palette, vec2((idx + 0.5) / u_paletteSize, 0.5)); }
`

const VERT = `attribute vec2 a_position; void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`
const GLSL_TYPES = { 1: 'float', 2: 'vec2', 3: 'vec3', 4: 'vec4' } as const
const IDENT = /^[A-Za-z][A-Za-z0-9_]*$/

interface UniformSpec { name: string; size: 1 | 2 | 3 | 4 }
interface Renderer {
  setMatrix: (map: ThresholdMap) => void
  setPalette: (colors: readonly Rgba[]) => void
  draw: (cols: number, rows: number, time: number, levels: number, uniforms: DitherUniforms) => void
  dispose: () => void
}

const buildFragment = (field: string, specs: readonly UniformSpec[]) => `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_resolution; uniform float u_time; uniform float u_levels;
uniform sampler2D u_thresholds; uniform float u_matrixSize; uniform float u_rankStep;
uniform sampler2D u_palette; uniform float u_paletteSize;
${specs.map((s) => `uniform ${GLSL_TYPES[s.size]} ${s.name};`).join('\n')}
${GLSL_HELPERS}
${field}
void main() {
  vec2 cell = floor(gl_FragCoord.xy), uv = (cell + 0.5) / u_resolution;
  float steps = u_levels - 1.0;
  float tone = floor(clamp(field(uv, u_resolution, u_time), 0.0, 1.0) * steps + 0.5) / steps;
  vec2 at = (mod(cell, u_matrixSize) + 0.5) / u_matrixSize;
  float threshold = (floor(texture2D(u_thresholds, at).r * 255.0 + 0.5) + 0.5 * u_rankStep) / 256.0;
  float scaled = tone * (u_paletteSize - 1.0), idx = floor(scaled);
  vec4 color = dither_paletteEntry(min(idx + step(threshold, scaled - idx), u_paletteSize - 1.0));
  gl_FragColor = vec4(color.rgb * color.a, color.a);
}`

const createTex = (gl: WebGLRenderingContext) => {
  const t = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, t)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  return t
}

const compile = (gl: WebGLRenderingContext, type: GLenum, src: string) => {
  const s = gl.createShader(type)
  if (!s) return null
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (gl.getShaderParameter(s, gl.COMPILE_STATUS)) return s
  gl.deleteShader(s)
  return null
}

const createRenderer = (gl: WebGLRenderingContext, field: string, specs: readonly UniformSpec[]): Renderer | null => {
  const v = compile(gl, gl.VERTEX_SHADER, VERT)
  const f = compile(gl, gl.FRAGMENT_SHADER, buildFragment(field, specs))
  const prog = gl.createProgram()
  if (!v || !f || !prog) return null
  gl.attachShader(prog, v)
  gl.attachShader(prog, f)
  gl.linkProgram(prog)
  gl.deleteShader(v)
  gl.deleteShader(f)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl.deleteProgram(prog); return null }
  gl.useProgram(prog)

  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const pos = gl.getAttribLocation(prog, 'a_position')
  gl.enableVertexAttribArray(pos)
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)

  const loc = (n: string) => gl.getUniformLocation(prog, n)
  const uRes = loc('u_resolution'), uTime = loc('u_time'), uLevels = loc('u_levels')
  const uMatSize = loc('u_matrixSize'), uRankStep = loc('u_rankStep'), uPalSize = loc('u_paletteSize')
  gl.uniform1i(loc('u_thresholds'), 0)
  gl.uniform1i(loc('u_palette'), 1)
  const custom = specs.map((s) => ({ ...s, loc: loc(s.name) }))
  const thresholds = createTex(gl), palette = createTex(gl)
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)

  return {
    dispose: () => { gl.deleteTexture(thresholds); gl.deleteTexture(palette); gl.deleteBuffer(buf); gl.deleteProgram(prog) },
    draw: (cols, rows, time, levels, uniforms) => {
      gl.viewport(0, 0, cols, rows)
      gl.uniform2f(uRes, cols, rows)
      gl.uniform1f(uTime, time)
      gl.uniform1f(uLevels, levels)
      for (const s of custom) {
        const val = uniforms[s.name]
        if (val === undefined) continue
        if (typeof val === 'number') gl.uniform1f(s.loc, val)
        else if (val.length === 2) gl.uniform2f(s.loc, val[0], val[1])
        else if (val.length === 3) gl.uniform3f(s.loc, val[0], val[1], val[2])
        else gl.uniform4f(s.loc, val[0], val[1], val[2], val[3])
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    setMatrix: (map) => {
      const step = 256 / map.steps
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, thresholds)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, map.size, map.size, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, Uint8Array.from(map.ranks, (r) => r * step))
      gl.uniform1f(uMatSize, map.size)
      gl.uniform1f(uRankStep, step)
    },
    setPalette: (colors) => {
      const bytes = new Uint8Array(colors.length * 4)
      colors.forEach((c, i) => bytes.set(c.map((ch) => Math.round(ch * 255)), i * 4))
      gl.activeTexture(gl.TEXTURE1)
      gl.bindTexture(gl.TEXTURE_2D, palette)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, colors.length, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, bytes)
      gl.uniform1f(uPalSize, colors.length)
    },
  }
}

export interface DitherShaderProps extends Omit<ComponentProps<'div'>, 'children'> {
  field: string
  uniforms?: DitherUniforms
  matrix?: DitherMatrix
  levels?: number
  cell?: number
  palette?: DitherPalette
  speed?: number
  animate?: boolean
  fps?: number
  stillTime?: number
  fallback?: ReactNode
}

const NO_UNIFORMS: DitherUniforms = {}
const CANVAS_CLASS = 'absolute top-0 left-0 block opacity-100 transition-opacity duration-700 ease-out [image-rendering:pixelated] group-data-[state=fallback]/dither:opacity-0 group-data-[state=fallback]/dither:duration-0 motion-reduce:transition-none'

export const DitherShader = ({
  field,
  uniforms = NO_UNIFORMS,
  matrix = 'bayer4',
  levels,
  cell,
  palette = DEFAULT_PALETTE,
  speed = 1,
  animate = true,
  fps = 30,
  stillTime = 0,
  fallback,
  className,
  'aria-hidden': ariaHidden = true,
  ref,
  ...props
}: DitherShaderProps) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<Renderer | null>(null)
  const sizeRef = useRef({ cols: 0, rows: 0 })
  const timeRef = useRef(stillTime)
  const hasFrameRef = useRef(false)
  const hasRunRef = useRef(false)
  const [hasFrame, setHasFrame] = useState(false)
  const near = useInView(rootRef, '200px')

  const map = getThresholdMap(matrix)
  const resolvedLevels = Math.min(256, Math.max(2, Math.round(levels ?? map.steps + 1)))
  const paletteKey = palette.join('|')
  const specs: UniformSpec[] = Object.keys(uniforms).sort().flatMap((name) => {
    const v = uniforms[name]
    return v !== undefined && IDENT.test(name) && !name.startsWith('u_') ? [{ name, size: typeof v === 'number' ? 1 : v.length }] : []
  })
  const specKey = specs.map((s) => `${s.name}:${s.size}`).join(',')

  const markFrame = (drawn: boolean) => {
    if (hasFrameRef.current !== drawn) { hasFrameRef.current = drawn; setHasFrame(drawn) }
  }

  const live = useRef({ levels: resolvedLevels, map, paletteKey, speed, uniforms })
  live.current = { levels: resolvedLevels, map, paletteKey, speed, uniforms }

  const draw = () => {
    const r = rendererRef.current
    const { cols, rows } = sizeRef.current
    if (!r || !cols || !rows) return
    r.draw(cols, rows, timeRef.current, live.current.levels, live.current.uniforms)
    markFrame(true)
  }

  const reduced = usePrefersReducedMotion()
  useEffect(() => { hasRunRef.current = false }, [stillTime])

  const loopState = useFrameLoop(
    (time, delta) => {
      if (delta > 0) { timeRef.current += delta * live.current.speed; hasRunRef.current = true }
      else if (reduced || !hasRunRef.current) timeRef.current = time
      draw()
    },
    { enabled: animate, fps, stillTime, target: rootRef },
  )

  useEffect(() => {
    const root = rootRef.current
    if (!root || !near) return
    const canvas = document.createElement('canvas')
    canvas.className = CANVAS_CLASS
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power', premultipliedAlpha: true, stencil: false })
    if (!gl) return
    root.append(canvas)

    const resolvePal = () => live.current.paletteKey.split('|').map((c) => resolveColor(c, root))
    const build = () => {
      rendererRef.current?.dispose()
      const r = createRenderer(gl, field, specs)
      rendererRef.current = r
      r?.setMatrix(live.current.map)
      r?.setPalette(resolvePal())
    }
    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const snapped = Math.max(1, Math.round((cell ?? readDitherCell(root)) * dpr)) / dpr
      const st = getComputedStyle(root)
      const cols = Math.max(1, Math.ceil((Number.parseFloat(st.width) || root.offsetWidth) / snapped))
      const rows = Math.max(1, Math.ceil((Number.parseFloat(st.height) || root.offsetHeight) / snapped))
      sizeRef.current = { cols, rows }
      canvas.width = cols
      canvas.height = rows
      canvas.style.width = `${cols * snapped}px`
      canvas.style.height = `${rows * snapped}px`
      draw()
    }

    const onTheme = () => { rendererRef.current?.setPalette(resolvePal()); draw() }
    const onLost = (e: Event) => { e.preventDefault(); rendererRef.current = null; markFrame(false) }
    const onRestored = () => { build(); draw() }

    build()
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(root)
    const unsub = subscribeToTheme(onTheme)
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)
    return () => {
      ro.disconnect(); unsub()
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      rendererRef.current?.dispose(); rendererRef.current = null
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove(); markFrame(false)
    }
  }, [field, specKey, cell, near])

  useEffect(() => { rendererRef.current?.setMatrix(map) }, [map])
  useEffect(() => {
    if (rootRef.current) rendererRef.current?.setPalette(paletteKey.split('|').map((c) => resolveColor(c, rootRef.current)))
  }, [paletteKey])
  useEffect(() => { if (loopState !== 'running') draw() })

  return (
    <div
      ref={(node) => {
        rootRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      aria-hidden={ariaHidden}
      data-state={hasFrame ? loopState : 'fallback'}
      className={cn('group/dither pointer-events-none relative overflow-hidden', className)}
      {...props}
    >
      <div
        data-dither-fallback
        className="absolute inset-0 opacity-0 transition-opacity delay-700 duration-0 group-data-[state=fallback]/dither:opacity-100 group-data-[state=fallback]/dither:delay-0"
      >
        {fallback ?? <div className="absolute inset-0" style={{ backgroundColor: cssColor(palette[0]) }} />}
      </div>
    </div>
  )
}
