import { Icon } from '@poetic/ui'
import { SpotlightSection, WindowMockup } from '@poetic/ui/blocks'

const TAB_ITEMS = [
  { id: 'wiki', label: 'Web browser - Wikipedia', badge: 'W', active: true },
  { id: 'apple', label: 'Apple', badge: 'A', dimmed: true },
  { id: 'gh', label: 'GitHub', badge: 'G', dimmed: true },
  { id: 'figma', label: 'Figma', badge: 'F', dimmed: true },
  { id: 'stripe', label: 'Stripe', badge: 'S', dimmed: true },
  { id: 'linear', label: 'Linear', badge: 'L', dimmed: true },
]

export default function SpotlightMetricDemo() {
  return (
    <div className="w-full overflow-hidden rounded-[16px] border border-border bg-canvas">
      <SpotlightSection
        kicker={
          <>
            <Icon name="moon" size={13} />
            Sleeping tabs
          </>
        }
        title="Nineteen tabs asleep. 88% lighter."
        body="A tab you haven’t looked at for half an hour gives its page back and keeps its place. Twenty heavy pages: 3.4 GB loaded, 0.4 GB with nineteen asleep, the tab on screen included. Pick one and it’s back in a fifth of a second."
        link={{ label: 'How it was measured', href: '#measured' }}
        backdrop="meadow"
        imageSrc="/paintings/poppy-meadow.jpg"
        media={<WindowMockup layout="sidebar" title="Web browser" items={TAB_ITEMS} lines={6} />}
        metric={{ value: '3.2 GB', label: 'reclaimed', delta: '-88%', deltaTone: 'success' }}
      />
    </div>
  )
}
