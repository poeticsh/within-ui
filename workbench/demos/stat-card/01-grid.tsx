import { Icon, StatCard } from '@poetic/ui'

export default function Grid() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-3">
      <StatCard label="Due today" value="42" hint="12 new · 30 review" icon={<Icon name="flame" size={14} />} />
      <StatCard label="Retention" value="91.4%" hint="Last 30 days" icon={<Icon name="chart" size={14} />} />
      <StatCard variant="well" label="Streak" value="18 days" hint="Best: 41" />
    </div>
  )
}
