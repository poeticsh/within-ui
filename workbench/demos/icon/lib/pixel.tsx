const color = import.meta.glob<string>('../svg/color/*.svg', { eager: true, query: '?raw', import: 'default' })
const mono = import.meta.glob<string>('../svg/mono/*.svg', { eager: true, query: '?raw', import: 'default' })
const source = import.meta.glob<string>('../svg/detail/*.svg', { eager: true, query: '?raw', import: 'default' })

export const PIXEL_NAMES = [
  'add', 'alert', 'attach', 'bug', 'chat', 'checkmark', 'chevron-down', 'chevron-left', 'close', 'code', 'copy', 'deck', 'delete', 'document', 'download', 'eraser', 'exam', 'field', 'flame', 'forward-chevron', 'home', 'minus', 'moon', 'more', 'pencil', 'person', 'photo', 'play-fill', 'refresh', 'search', 'send', 'settings', 'share', 'sidebar', 'sliders', 'sparkles', 'star-fill', 'sun', 'tag', 'terminal', 'undo', 'upload',
] as const
export type PixelName = (typeof PIXEL_NAMES)[number]

export function PixelIcon({ name, size = 16, tone = 'color' }: { name: PixelName; size?: 16 | 32 | 48; tone?: 'color' | 'mono' }) {
  // Only 13 icons have a mono draft; the rest show in color.
  const svg = (tone === 'mono' ? mono[`../svg/mono/${name}.svg`] : undefined)
    ?? source[`../svg/detail/${name}.svg`] ?? color[`../svg/color/${name}.svg`]
  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 [&>svg]:block [&>svg]:size-full"
      style={{ width: size, height: size }}
      // Our own generated SVG files, not user content.
      dangerouslySetInnerHTML={{ __html: svg ?? '' }}
    />
  )
}
