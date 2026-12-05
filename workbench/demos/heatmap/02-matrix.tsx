import { Heatmap } from '@poetic/ui/charts'

const rows = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const columns = Array.from({ length: 24 }, (_, h) => `${h}:00`)
const data = rows.map((_, r) => columns.map((_, h) => Math.max(0, Math.round(Math.sin((h - 6) / 4) * 10 - (r > 4 ? 4 : 0)))))

export default function Matrix() {
  return <Heatmap className="max-w-xl" mode="matrix" rows={rows} columns={columns} data={data} color="green" steps={5} unit="session" />
}
