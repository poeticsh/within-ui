import { Icon } from '@poetic/ui'
import { InteractiveStage, WindowMockup } from '@poetic/ui/blocks'

export default function InteractiveStageDemo() {
  return (
    <div className="w-full overflow-hidden rounded-[20px]">
      <InteractiveStage
        kicker={
          <>
            <Icon name="sliders" size={13} />
            Make it yours
          </>
        }
        title="The window bends to how you work, not the other way round."
        backdrop="coast"
        imageSrc="/paintings/stormy-coast.jpg"
        defaultModeId="space"
        modes={[
          {
            id: 'space',
            label: 'A colour per space',
            icon: <Icon name="sparkles" size={13} />,
            stage: (
              <WindowMockup
                layout="sidebar"
                title="Typography"
                lines={5}
                className="aspect-[16/10] w-full"
              />
            ),
          },
          {
            id: 'top',
            label: 'Tabs across the top',
            icon: <Icon name="field" size={13} />,
            stage: (
              <WindowMockup
                layout="top-tabs"
                chromeTint="#dfe8f5"
                title="Editorial notes"
                lines={5}
                className="aspect-[16/10] w-full"
              />
            ),
          },
          {
            id: 'icons',
            label: 'Icons only',
            icon: <Icon name="sidebar" size={13} />,
            stage: (
              <WindowMockup
                layout="icons"
                chromeTint="#f3e0e3"
                title="Typography"
                lines={6}
                className="aspect-[16/10] w-full"
              />
            ),
          },
          {
            id: 'split',
            label: 'Split workspace',
            icon: <Icon name="deck" size={13} />,
            stage: (
              <WindowMockup
                layout="split"
                chromeTint="#dcefdf"
                title="Specification"
                secondaryTitle="Review notes"
                lines={5}
                className="aspect-[16/10] w-full"
              />
            ),
          },
        ]}
      />
    </div>
  )
}
