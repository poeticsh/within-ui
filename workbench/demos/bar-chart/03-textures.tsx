import { BarChart } from '@poetic/ui/charts'

const load = [
  { hour: '9', a: 4, b: 6 },
  { hour: '10', a: 7, b: 5 },
  { hour: '11', a: 5, b: 8 },
  { hour: '12', a: 9, b: 3 },
  { hour: '13', a: 6, b: 7 },
]

export default function Textures() {
  return (
    <div className="grid w-full max-w-md gap-6">
      <BarChart data={load} x="hour" fill="dotted" height={160} highlight="none" series={[{ label: 'Queue A', value: 'a', color: 'orange' }, { label: 'Queue B', value: 'b', color: 'purple' }]} />
      <BarChart data={load} x="hour" fill="hatched" height={160} highlight="none" series={[{ label: 'Queue A', value: 'a', color: 'red' }, { label: 'Queue B', value: 'b', color: 'grey' }]} />
    </div>
  )
}
