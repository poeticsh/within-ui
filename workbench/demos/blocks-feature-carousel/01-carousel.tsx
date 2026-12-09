import { Icon } from '@poetic/ui'
import { FeatureCarousel, WindowMockup } from '@poetic/ui/blocks'

export default function FeatureCarouselDemo() {
  return (
    <div className="w-full overflow-hidden rounded-[16px] border border-border bg-canvas">
      <FeatureCarousel
        kicker={
          <>
            <Icon name="sparkles" size={13} />
            Features
          </>
        }
        title="Built in, so there is nothing to install."
        subtitle="What your workspace does from the first launch, with its own quiet UI."
        items={[
          {
            id: 'fold-column',
            title: 'A column that folds',
            icon: <Icon name="sidebar" size={13} />,
            backdrop: 'harbor',
            imageSrc: '/paintings/moret-bridge.jpg',
            bleed: true,
            visual: (
              <WindowMockup
                layout="sidebar"
                bleed
                showSpaceDots={false}
                title="Typography"
                lines={5}
                className="h-full w-full"
              />
            ),
            captionLead: 'Fold the column',
            captionBody: 'to its icons with',
            shortcut: '⌘S',
          },
          {
            id: 'split-view',
            title: 'Split View',
            icon: <Icon name="field" size={13} />,
            backdrop: 'canyon',
            imageSrc: '/paintings/warm-canyon.jpg',
            visual: (
              <WindowMockup
                layout="split"
                title="The article"
                secondaryTitle="Notes"
                lines={4}
                className="w-full"
              />
            ),
            captionLead: 'Two or more pages side by side,',
            shortcut: '⌥⌘N',
          },
          {
            id: 'reading-mode',
            title: 'Reading mode',
            icon: <Icon name="book" size={13} />,
            backdrop: 'twilight',
            imageSrc: '/paintings/garden-blossoms.jpg',
            visual: (
              <WindowMockup
                layout="reader"
                title="Bauhaus"
                subtitle="en.wikipedia.org"
                lines={5}
                className="w-full"
              />
            ),
            captionLead: 'Just the article,',
            shortcut: '⇧⌘R',
          },
          {
            id: 'quiet-space',
            title: 'Calm focus',
            icon: <Icon name="moon" size={13} />,
            backdrop: 'meadow',
            imageSrc: '/paintings/poppy-meadow.jpg',
            visual: (
              <WindowMockup
                layout="top-tabs"
                title="Field notes"
                lines={4}
                className="w-full"
              />
            ),
            captionLead: 'Tabs across the top',
            captionBody: 'when you want the full canvas.',
            shortcut: '⌘T',
          },
        ]}
      />
    </div>
  )
}
