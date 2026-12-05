import { Button, usePoeticTheme } from '@poetic/ui'

export default function UsePoeticTheme() {
  const { theme, preference, setPreference } = usePoeticTheme()

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex gap-1.5">
        <Button onClick={() => setPreference('paper')}>Paper</Button>
        <Button onClick={() => setPreference('ink')}>Ink</Button>
        <Button onClick={() => setPreference('system')}>System</Button>
      </div>
      <span className="font-mono text-[11px] text-ink-subtle">
        preference: {preference} · resolved: {theme}
      </span>
    </div>
  )
}
