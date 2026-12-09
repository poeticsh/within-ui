import { GlassButton } from '../CraftIcons'
import { API_INTEGRATIONS, MCP_CONNECTIONS, START_BUILDING_ITEMS } from '../data'

export function ImagineSection() {
  return (
    <div id="craft-imagine" className="my-12 lg:my-15">
      <div className="craft-shadow-block isolate relative flex flex-col gap-6 overflow-hidden rounded-3xl px-5 py-6 md:gap-8 md:rounded-[32px] md:p-8 lg:gap-10 lg:p-10 xl:flex-row xl:p-12 2xl:mx-auto 2xl:max-w-[1240px]">
        {/* Mint textured paper backdrop */}
        <div className="absolute inset-0 -z-10 rounded-[32px] bg-[#9bd8a9]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-[32px] opacity-50 mix-blend-overlay"
          style={{ backgroundImage: 'var(--craft-paper-texture-full)', backgroundSize: '100% 100%' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-[32px] opacity-50 mix-blend-overlay select-none"
          style={{
            backgroundImage: 'var(--craft-paper-texture)',
            backgroundRepeat: 'repeat',
            backgroundSize: '298px 211px',
            backgroundPosition: 'left top',
          }}
        />

        {/* Left column */}
        <div className="relative flex flex-1 flex-col md:pl-2 lg:px-6 lg:py-2 xl:py-6">
          <div className="flex flex-col gap-2 md:gap-4">
            <div className="craft-h4 text-sm text-[#030302bf] md:text-base">Imagine</div>
            <h3 className="craft-h3 text-2xl md:text-3xl lg:text-4xl">
              Imagine the possibilities when everything’s connected to Craft
            </h3>
            <p className="craft-p text-sm text-[#030302bf] md:text-base">
              Make Craft yours — connect the tools you love, build what you need.
            </p>
          </div>
          <GlassButton href="#craft-imagine" className="mt-6 md:mt-8" ariaLabel="Learn more about Imagine with Craft">
            Learn more
          </GlassButton>
        </div>

        {/* Right bento cards */}
        <div className="relative md:w-auto md:max-w-[896px]">
          <div className="w-full lg:max-w-[896px] xl:w-[652px]">
            <div className="flex flex-col gap-3 sm:gap-5">
              {/* Top row: MCP connections + API integrations */}
              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="craft-shadow-block flex-1 rounded-2xl bg-white/90 p-5 xl:p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" />
                      <path d="M19 15l.88 2.12L22 18l-2.12.88L19 21l-.88-2.12L16 18l2.12-.88L19 15z" />
                    </svg>
                    <span className="font-medium text-[#030302]">MCP connections</span>
                  </div>
                  <div className="grid grid-cols-4 place-items-center gap-2 md:gap-3 xl:gap-4">
                    {MCP_CONNECTIONS.map((app) => (
                      <a
                        key={app.name}
                        href={app.href}
                        className="group relative flex aspect-square w-full max-w-14 items-center justify-center xl:aspect-auto xl:h-12 xl:w-12 xl:max-w-none"
                      >
                        <img
                          alt={app.name}
                          src={app.icon}
                          width={48}
                          height={48}
                          className="h-full w-full rounded-xl shadow-md transition-all hover:scale-110 hover:shadow-lg md:group-hover:opacity-20 xl:h-12 xl:w-12"
                        />
                        <span className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center rounded-xl bg-black/80 px-1 py-1 text-center text-[10px] leading-tight text-white opacity-0 transition-opacity group-hover:opacity-100 md:flex">
                          {app.name}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="craft-shadow-block flex-1 rounded-2xl bg-white/90 p-5 xl:p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="3" width="7" height="7" rx="1.5" />
                      <rect x="14" y="3" width="7" height="7" rx="1.5" />
                      <rect x="3" y="14" width="7" height="7" rx="1.5" />
                      <rect x="14" y="14" width="7" height="7" rx="1.5" />
                    </svg>
                    <span className="font-medium text-[#030302]">API integrations</span>
                  </div>
                  <div className="grid grid-cols-4 place-items-center gap-2 md:gap-3 xl:gap-4">
                    {API_INTEGRATIONS.map((app) => (
                      <a
                        key={app.name}
                        href={app.href}
                        className="group relative flex aspect-square w-full max-w-14 items-center justify-center xl:aspect-auto xl:h-12 xl:w-12 xl:max-w-none"
                      >
                        <img
                          alt={app.name}
                          src={app.icon}
                          width={48}
                          height={48}
                          className="h-full w-full rounded-xl shadow-md transition-all hover:scale-110 hover:shadow-lg md:group-hover:opacity-20 xl:h-12 xl:w-12"
                        />
                        <span className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center rounded-xl bg-black/80 px-1 py-1 text-center text-[10px] leading-tight text-white opacity-0 transition-opacity group-hover:opacity-100 md:flex">
                          {app.name}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Start Building */}
              <div className="craft-shadow-block rounded-2xl bg-white/90 p-5 xl:p-6">
                <div className="mb-4 flex items-center gap-3">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
                  </svg>
                  <span className="font-medium text-[#030302]">Start Building</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {START_BUILDING_ITEMS.map((label) => (
                    <a
                      key={label}
                      href="#craft-imagine"
                      className="rounded-xl bg-[#9BD8A9] px-4 py-3 text-center text-sm font-medium text-[#030302] transition-all hover:scale-105 hover:bg-[#8bc999] hover:shadow-lg"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Community */}
              <a
                href="#craft-community"
                className="craft-shadow-block flex flex-col gap-4 rounded-2xl bg-white/90 p-5 transition-all hover:bg-white md:flex-row md:items-center md:gap-6 md:p-6"
              >
                <div className="flex shrink-0 items-center gap-3">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <span className="font-medium text-[#030302]">Community</span>
                </div>
                <div className="flex flex-1 items-center justify-between md:justify-end md:gap-4">
                  <div className="flex -space-x-2">
                    <div className="h-10 w-10 rounded-full bg-[#9ed4ef]" />
                    <div className="h-10 w-10 rounded-full bg-[#9bd8a9]" />
                    <div className="h-10 w-10 rounded-full bg-[#b8caf5]" />
                    <div className="h-10 w-10 rounded-full bg-[#fde99b]" />
                    <div className="h-10 w-10 rounded-full bg-[#1a1a1a]" />
                  </div>
                  <div className="text-right md:text-left">
                    <p className="font-medium text-[#030302]">200+ builders</p>
                    <p className="text-sm text-[#03030280]">Explore community templates</p>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
