import { Icon } from '@poetic/ui'
import { SpotlightSection, WindowMockup } from '@poetic/ui/blocks'

export default function SpotlightWaitlistDemo() {
  return (
    <div className="w-full overflow-hidden rounded-[16px] border border-border bg-canvas">
      <SpotlightSection
        mediaSide="left"
        kicker={
          <>
            <Icon name="sparkles" size={13} />
            iPhone, in beta
          </>
        }
        title="Your Mac’s tabs, in your pocket."
        body="The address in one pill at the bottom, every tab in one sheet, and your Mac’s pins synced through your own iCloud, end-to-end encrypted."
        backdrop="twilight"
        imageSrc="/paintings/garden-blossoms.jpg"
        media={
          <WindowMockup
            layout="reader"
            title="Pocket workspace"
            subtitle="Synced via iCloud"
            lines={5}
          />
        }
        waitlist={{
          placeholder: 'you@example.com',
          buttonLabel: 'Join the beta',
          successMessage: 'You’re on the list. We’ll email your TestFlight link when your spot opens.',
          finePrint: 'Free · iOS 18 or later · your email is used only for beta access.',
        }}
      />
    </div>
  )
}
