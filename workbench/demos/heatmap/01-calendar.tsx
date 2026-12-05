import { Heatmap } from '@poetic/ui/charts'

const DAY = 86_400_000
const end = Date.UTC(2026, 11, 5)
const days = Array.from({ length: 182 }, (_, i) => {
  const date = new Date(end - (181 - i) * DAY)
  const wave = Math.sin(i / 9) + Math.sin(i / 3.7)
  return { date, value: Math.max(0, Math.round(wave * 12 + (i % 7 === 6 ? -6 : 8))) }
})

export default function Calendar() {
  return <Heatmap className="max-w-xl" data={days} weeks={26} weekStart={1} unit={{ one: 'review', other: 'reviews' }} />
}
