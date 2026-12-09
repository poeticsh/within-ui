import { Icon } from '@poetic/ui'
import { Glass } from '@poetic/ui/glass'
import { useState } from 'react'

const FEATURES = [
  { id: 'space', label: 'A colour per space', icon: 'sparkles' as const },
  { id: 'colour', label: 'Pick the colour', icon: 'sliders' as const },
  { id: 'favicons', label: 'Favicons as letters', icon: 'tag' as const },
  { id: 'tabs', label: 'Tabs across the top', icon: 'field' as const },
  { id: 'icons', label: 'Icons only', icon: 'sidebar' as const },
]

export default function RefractivePills() {
  const [active, setActive] = useState('colour')

  return (
    <div className="poetic-bokeh-meadow relative isolate flex min-h-64 w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-[22px] p-6 sm:p-10">
      <Glass className="inline-flex items-center gap-2 rounded-[14px] px-4 py-2 text-[15px] font-medium tracking-[-0.01em] text-white">
        <Icon name="sparkles" size={16} />
        <span>Make it yours</span>
      </Glass>

      <div role="tablist" aria-label="Workspace features" className="flex flex-wrap items-center justify-center gap-2">
        {FEATURES.map((item) => {
          const selected = item.id === active
          if (selected) {
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={true}
                onClick={() => setActive(item.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-neutral-950 transition-colors"
              >
                <Icon name={item.icon} size={14} />
                <span>{item.label}</span>
              </button>
            )
          }
          return (
            <Glass key={item.id} asChild>
              <button
                type="button"
                role="tab"
                aria-selected={false}
                onClick={() => setActive(item.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-white transition-colors"
              >
                <Icon name={item.icon} size={14} />
                <span>{item.label}</span>
              </button>
            </Glass>
          )
        })}
      </div>
    </div>
  )
}
