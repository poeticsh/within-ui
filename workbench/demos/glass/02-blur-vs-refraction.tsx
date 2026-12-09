import { Icon } from '@poetic/ui'
import { Glass } from '@poetic/ui/glass'

export default function BlurVsRefraction() {
  return (
    <div className="poetic-bokeh-meadow relative isolate grid w-full gap-6 overflow-hidden rounded-[22px] p-6 sm:grid-cols-2 sm:p-8">
      <div className="flex flex-col items-center gap-3">
        <span className="text-[11px] font-medium tracking-[0.04em] text-white/75 uppercase">
          CSS backdrop-blur
        </span>
        <div className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/18 px-5 py-2.5 text-[14px] font-medium text-white backdrop-blur-[8px] backdrop-saturate-135">
          <Icon name="sparkles" size={15} />
          <span>Gaussian blur only</span>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3">
        <span className="text-[11px] font-medium tracking-[0.04em] text-white/75 uppercase">
          Real glass refraction
        </span>
        <Glass className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-medium text-white">
          <Icon name="sparkles" size={15} />
          <span>Optical bezel bend</span>
        </Glass>
      </div>
    </div>
  )
}
