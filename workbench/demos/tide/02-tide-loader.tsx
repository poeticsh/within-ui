import { TideLoader } from '@poetic/ui'

export default function Loader() {
  return (
    <div className="flex items-end gap-8">
      <TideLoader />
      <TideLoader className="w-16" />
      <TideLoader className="w-24 text-ink" label="Loading library" />
    </div>
  )
}
