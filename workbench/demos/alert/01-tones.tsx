import { Alert, type AlertTone } from '@poetic/ui'

const ALERTS: { tone: AlertTone; label: string }[] = [
  { tone: 'info', label: 'Metadata note or quiet status update.' },
  { tone: 'success', label: 'Capture verified and ready for catalog.' },
  { tone: 'warning', label: 'Pending review before publishing.' },
  { tone: 'danger', label: 'Action failed or requires destructive confirmation.' },
]

export default function Tones() {
  return (
    <div className="grid w-full gap-1.5 sm:grid-cols-2">
      {ALERTS.map(({ tone, label }) => (
        <Alert key={tone} tone={tone} className="px-3 py-2 text-[11px]">
          {label}
        </Alert>
      ))}
    </div>
  )
}
