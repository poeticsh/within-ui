import { BarChart } from '@poetic/ui/charts'

const months = [
  { month: 'Jan', new: 120, review: 340 },
  { month: 'Feb', new: 90, review: 410 },
  { month: 'Mar', new: 160, review: 380 },
  { month: 'Apr', new: 70, review: 460 },
  { month: 'May', new: 140, review: 520 },
  { month: 'Jun', new: 110, review: 490 },
]

export default function Stacked() {
  return (
    <BarChart
      className="max-w-md"
      data={months}
      x="month"
      layout="stacked"
      highlight="max"
      series={[
        { label: 'Review', value: 'review', color: 'green' },
        { label: 'New', value: 'new', color: 'blue' },
      ]}
    />
  )
}
