import { BarChart } from '@poetic/ui/charts'

const week = [
  { day: 'Mon', reviews: 12 },
  { day: 'Tue', reviews: 31 },
  { day: 'Wed', reviews: 18 },
  { day: 'Thu', reviews: 0 },
  { day: 'Fri', reviews: 24 },
  { day: 'Sat', reviews: 9 },
  { day: 'Today', reviews: 27 },
]

export default function WeeklyReviews() {
  return (
    <BarChart
      className="max-w-md"
      data={week}
      x="day"
      series={[{ label: 'Reviews', value: 'reviews' }]}
      guide={{ value: 20, label: 'Goal' }}
      caption="Goal met 4 of 7 days"
      height={200}
    />
  )
}
