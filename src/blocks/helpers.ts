export type BlockBackdrop =
  | 'meadow'
  | 'coast'
  | 'canyon'
  | 'twilight'
  | 'harbor'
  | 'gallery'
  | 'paper'

export interface BlockBackdropPreset {
  readonly label: string
  readonly background: string
  readonly backgroundColor: string
  readonly darkText: boolean
}

export const BLOCK_BACKDROPS: Record<BlockBackdrop, BlockBackdropPreset> = {
  meadow: {
    label: 'Poppy meadow',
    backgroundColor: '#5c6b42',
    darkText: false,
    background: [
      'radial-gradient(ellipse 68% 54% at 18% 14%, rgba(196, 214, 228, 0.88) 0%, transparent 62%)',
      'radial-gradient(ellipse 52% 46% at 84% 18%, rgba(154, 186, 206, 0.72) 0%, transparent 58%)',
      'radial-gradient(ellipse 46% 42% at 22% 84%, rgba(214, 96, 54, 0.72) 0%, transparent 58%)',
      'radial-gradient(ellipse 54% 48% at 62% 88%, rgba(232, 186, 74, 0.68) 0%, transparent 62%)',
      'radial-gradient(ellipse 40% 34% at 88% 76%, rgba(194, 78, 46, 0.56) 0%, transparent 56%)',
      'linear-gradient(180deg, #98b2c4 0%, #99ae87 42%, #748447 72%, #596836 100%)',
    ].join(', '),
  },
  coast: {
    label: 'Stormy coast',
    backgroundColor: '#3a3330',
    darkText: false,
    background: [
      'radial-gradient(ellipse 64% 48% at 68% 20%, rgba(242, 198, 158, 0.85) 0%, transparent 60%)',
      'radial-gradient(ellipse 56% 42% at 24% 26%, rgba(132, 92, 74, 0.82) 0%, transparent 62%)',
      'radial-gradient(ellipse 52% 38% at 54% 66%, rgba(176, 188, 178, 0.44) 0%, transparent 60%)',
      'radial-gradient(ellipse 48% 40% at 14% 88%, rgba(44, 34, 28, 0.88) 0%, transparent 62%)',
      'radial-gradient(ellipse 48% 38% at 86% 88%, rgba(56, 68, 66, 0.82) 0%, transparent 64%)',
      'linear-gradient(180deg, #7c5c4f 0%, #b9937e 34%, #828b85 66%, #3f4a49 100%)',
    ].join(', '),
  },
  canyon: {
    label: 'Warm canyon',
    backgroundColor: '#563c24',
    darkText: false,
    background: [
      'radial-gradient(ellipse 42% 52% at 46% 12%, rgba(146, 178, 206, 0.88) 0%, transparent 60%)',
      'radial-gradient(ellipse 58% 50% at 18% 58%, rgba(148, 92, 46, 0.84) 0%, transparent 64%)',
      'radial-gradient(ellipse 56% 52% at 82% 48%, rgba(112, 68, 34, 0.86) 0%, transparent 64%)',
      'radial-gradient(ellipse 60% 42% at 50% 92%, rgba(54, 38, 24, 0.92) 0%, transparent 68%)',
      'linear-gradient(180deg, #7a6049 0%, #8c5a32 45%, #5a3c22 100%)',
    ].join(', '),
  },
  twilight: {
    label: 'Garden twilight',
    backgroundColor: '#3f513b',
    darkText: false,
    background: [
      'radial-gradient(ellipse 54% 44% at 32% 18%, rgba(178, 198, 224, 0.82) 0%, transparent 58%)',
      'radial-gradient(ellipse 48% 44% at 76% 24%, rgba(92, 120, 74, 0.78) 0%, transparent 60%)',
      'radial-gradient(ellipse 44% 38% at 58% 64%, rgba(232, 226, 186, 0.52) 0%, transparent 58%)',
      'radial-gradient(ellipse 52% 44% at 20% 82%, rgba(68, 92, 62, 0.84) 0%, transparent 64%)',
      'linear-gradient(180deg, #8aa0b8 0%, #6b8064 46%, #45563f 100%)',
    ].join(', '),
  },
  harbor: {
    label: 'Stone bridge',
    backgroundColor: '#5a6368',
    darkText: false,
    background: [
      'radial-gradient(ellipse 70% 48% at 30% 14%, rgba(214, 222, 232, 0.9) 0%, transparent 62%)',
      'radial-gradient(ellipse 54% 44% at 78% 24%, rgba(196, 182, 158, 0.76) 0%, transparent 58%)',
      'radial-gradient(ellipse 64% 40% at 50% 86%, rgba(86, 102, 92, 0.84) 0%, transparent 64%)',
      'linear-gradient(180deg, #b8c2ce 0%, #99a0a4 44%, #68726c 76%, #4a5452 100%)',
    ].join(', '),
  },
  gallery: {
    label: 'Quiet stone',
    backgroundColor: 'var(--poetic-well)',
    darkText: true,
    background:
      'radial-gradient(ellipse 80% 70% at 50% 0%, color-mix(in oklch, var(--poetic-accent) 9%, transparent) 0%, transparent 72%), linear-gradient(180deg, var(--poetic-well) 0%, var(--poetic-surface-subtle) 100%)',
  },
  paper: {
    label: 'Clean paper',
    backgroundColor: 'var(--poetic-surface-subtle)',
    darkText: true,
    background: 'linear-gradient(180deg, var(--poetic-surface-subtle) 0%, var(--poetic-well) 100%)',
  },
}

export interface BenchmarkEntry {
  id?: string | undefined
  label: string
  value: number
  formattedValue?: string | undefined
  highlight?: boolean | undefined
  note?: string | undefined
}

export interface ComputedBenchmarkBar {
  label: string
  value: number
  formattedValue: string
  widthPercent: number
  highlight: boolean
  note?: string | undefined
}

export function computeBenchmarkBars(
  entries: readonly BenchmarkEntry[],
  unit = '',
): ComputedBenchmarkBar[] {
  const max = entries.reduce((acc, item) => (item.value > acc ? item.value : acc), 0)
  return entries.map((item) => {
    const rawPercent = max > 0 ? (Math.max(0, item.value) / max) * 100 : 0
    const widthPercent = item.value > 0 ? Math.max(4, Math.min(100, Math.round(rawPercent * 10) / 10)) : 0
    const formattedValue =
      item.formattedValue ?? (unit ? `${item.value.toLocaleString('en-US')} ${unit}` : item.value.toLocaleString('en-US'))
    return {
      label: item.label,
      value: item.value,
      formattedValue,
      widthPercent,
      highlight: Boolean(item.highlight),
      note: item.note,
    }
  })
}

export type ComparisonCellStatus = 'yes' | 'partial' | 'no' | 'unknown'

export type ComparisonCellValue =
  | ComparisonCellStatus
  | {
      status: ComparisonCellStatus
      label?: string | undefined
    }
  | {
      text: string
      tone?: 'default' | 'accent' | 'muted' | undefined
    }

export interface NormalizedComparisonCell {
  kind: 'status' | 'text'
  status?: ComparisonCellStatus | undefined
  text: string
  tone: 'default' | 'accent' | 'muted'
}

const STATUS_LABELS: Record<ComparisonCellStatus, string> = {
  yes: 'Yes',
  partial: 'Partly',
  no: 'No',
  unknown: 'Unknown',
}

export function resolveComparisonCell(value: ComparisonCellValue): NormalizedComparisonCell {
  if (typeof value === 'string') {
    return {
      kind: 'status',
      status: value,
      text: STATUS_LABELS[value],
      tone: value === 'yes' ? 'accent' : value === 'no' ? 'muted' : 'default',
    }
  }
  if ('status' in value) {
    return {
      kind: 'status',
      status: value.status,
      text: value.label ?? STATUS_LABELS[value.status],
      tone: value.status === 'yes' ? 'accent' : value.status === 'no' ? 'muted' : 'default',
    }
  }
  return {
    kind: 'text',
    text: value.text,
    tone: value.tone ?? 'default',
  }
}

export function clampCarouselIndex(current: number, delta: number, count: number): number {
  if (count <= 0) return 0
  return Math.max(0, Math.min(count - 1, current + delta))
}
