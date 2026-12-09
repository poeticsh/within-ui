import { ChevronMini, FolderMini, GlassButton } from '../CraftIcons'
import { COLLECTIONS_ROWS, COVER_THEMES } from '../data'
import { TestimonialQuote } from './TestimonialQuote'

export function OrganizeAndCustomize() {
  return (
    <>
      {/* ORGANIZE */}
      <section
        id="craft-organize"
        className="isolate relative mx-auto my-12 flex w-full flex-col gap-12 lg:my-15 lg:gap-15"
      >
        <div
          aria-hidden="true"
          className="absolute top-30 -right-50 -z-10 hidden aspect-[7/4] h-[225px] w-[461px] lg:block"
        >
          <img
            alt=""
            src="/craft/images/cloud.DFpU39Sd.png"
            draggable={false}
            className="absolute inset-0 transform-gpu select-none"
          />
        </div>

        <div className="mx-auto flex flex-col items-center gap-4">
          <span className="craft-h4 text-[#030302a6]">Organize</span>
          <h2 className="craft-h2 max-w-[554px] text-center md:w-auto">
            Structure That Adapts
            <br />
            to Your Thinking
          </h2>
          <p className="craft-p max-w-[720px] text-center text-[#030302a6]">
            Choose any approach that fits your mind: organize with spaces, folders and tags, or build rich databases
            with collections
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 lg:flex-row lg:justify-center">
          {/* Card 1: Spaces */}
          <div className="craft-shadow-block isolate relative flex h-[320px] w-full max-w-[440px] flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl p-6 xl:h-[380px] xl:p-8 2xl:p-6">
            <img
              alt=""
              src="/craft/images/mountain_purple_bg.Cxs85vNP.png"
              className="absolute inset-0 -z-10 h-full w-full object-cover"
            />
            <div className="flex flex-col gap-2 text-center">
              <h3 className="craft-h5">Spaces</h3>
              <p className="text-[15px] leading-[140%] text-[#03030280]">
                Switch between work mode
                <br /> and personal mode
              </p>
            </div>
            <div className="relative h-full w-full">
              {/* Personal Space */}
              <div className="craft-font-ui craft-shadow-block absolute top-0 -left-1 w-[225px] space-y-3 rounded-2xl bg-[#F5F5F7] px-2 py-3">
                <div className="flex items-center justify-between p-2">
                  <div className="flex items-center gap-2">
                    <img src="/craft/images/Cat.DhMsKGnC.svg" alt="" width={21} height={20} className="max-w-none" />
                    <span className="text-[13px] font-semibold">Personal Space</span>
                  </div>
                  <ChevronMini className="h-[12px] w-[12px] translate-y-[2px] rotate-90" />
                </div>
                <div className="space-y-5 py-2">
                  <div className="pl-2">
                    <div className="pb-3 text-[12px] font-semibold">Starred</div>
                    <div className="space-y-2 text-[13px] text-[#1F2225CC]">
                      <div className="flex items-center gap-2 pl-[4px]">
                        <span className="inline-block h-[18px] w-[14px] rounded-[3px] border border-black/20 bg-white" />
                        <span>Workout Routine</span>
                      </div>
                      <div className="flex items-center gap-2 pl-[4px]">
                        <span className="inline-block h-[18px] w-[14px] rounded-[3px] border border-black/20 bg-white" />
                        <span>Lily Schedule</span>
                      </div>
                    </div>
                  </div>
                  <div className="pl-2">
                    <div className="pb-3 text-[12px] font-semibold">Folders</div>
                    <div className="flex items-center gap-2 pl-[4px] text-[13px] text-[#1F2225CC]">
                      <ChevronMini />
                      <FolderMini />
                      <span>Notes</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hard Work Space */}
              <div className="craft-font-ui craft-shadow-block absolute top-18 -right-1 w-[225px] space-y-3 rounded-2xl bg-[#F5F5F7] px-2 py-3">
                <div className="flex items-center justify-between p-2">
                  <div className="flex items-center gap-2">
                    <img src="/craft/images/icon-sky.Bwx3pZif.png" alt="" className="h-[20px] w-[20px]" />
                    <span className="text-[13px] font-semibold">Hard Work Space</span>
                  </div>
                  <ChevronMini className="h-[12px] w-[12px] translate-y-[2px] rotate-90" />
                </div>
                <div className="space-y-5 py-2">
                  <div className="pl-2">
                    <div className="pb-3 text-[12px] font-semibold">Starred</div>
                    <div className="flex items-center gap-2 pl-[4px] text-[13px] text-[#1F2225CC]">
                      <span className="inline-block h-[18px] w-[14px] rounded-[3px] border border-black/20 bg-white" />
                      <span>Brand Identity</span>
                    </div>
                  </div>
                  <div className="pl-2">
                    <div className="pb-3 text-[12px] font-semibold">Tags</div>
                    <div className="space-y-2 text-[13px] text-[#1F2225CC]">
                      <div className="flex items-center gap-2 pl-[4px]">
                        <span className="text-[#1F222580]">#</span>
                        <span>Idea</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Folders & Tags */}
          <div className="craft-shadow-block isolate relative flex h-[320px] w-full max-w-[440px] flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl p-6 xl:h-[380px] xl:p-8 2xl:p-6">
            <img
              alt=""
              src="/craft/images/mountain_blue_bg.xQ14jgsX.png"
              className="absolute inset-0 -z-10 h-full w-full object-cover"
            />
            <div className="flex flex-col gap-2 text-center">
              <h3 className="craft-h5">Folders &amp; Tags</h3>
              <p className="text-[15px] leading-[140%] text-[#03030280]">
                Classic structure for clear
                <br />
                hierarchies
              </p>
            </div>
            <div className="relative h-full w-full">
              <div className="absolute top-1/2 left-1/2 h-full w-[295px] -translate-x-1/2 -translate-y-1/2">
                <div className="craft-font-ui craft-shadow-block absolute top-3 left-1 w-[202px] -rotate-[8deg] space-y-3 rounded-2xl bg-[#F5F5F7] px-2 py-3">
                  <div className="py-2 pl-2">
                    <div className="pb-3 text-[12px] font-semibold">Folders</div>
                    <div className="space-y-2 text-[13px] text-[#1F2225CC]">
                      <div className="flex items-center gap-2 pl-[4px]">
                        <ChevronMini />
                        <FolderMini />
                        <span>Notes</span>
                      </div>
                      <div className="flex items-center gap-2 pl-[4px]">
                        <ChevronMini />
                        <FolderMini />
                        <span>Idea</span>
                      </div>
                      <div className="flex items-center gap-2 pl-[4px]">
                        <ChevronMini />
                        <span>🧘‍♂️</span>
                        <span>Thinking</span>
                      </div>
                      <div className="flex items-center gap-2 pl-[4px]">
                        <ChevronMini />
                        <span>🌍</span>
                        <span>Travel</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="craft-font-ui craft-shadow-block absolute top-3 right-0 w-[177px] rotate-[8deg] space-y-3 rounded-2xl bg-[#F5F5F7] px-2 py-3">
                  <div className="py-2 pl-2">
                    <div className="pb-3 text-[12px] font-semibold">Tags</div>
                    <div className="space-y-2 text-[13px] text-[#1F2225CC]">
                      <div className="flex items-center gap-2 pl-[4px]">
                        <span className="text-[#1F222580]">#</span>
                        <span>idea</span>
                      </div>
                      <div className="flex items-center gap-2 pl-[4px]">
                        <span className="text-[#1F222580]">#</span>
                        <span>design</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Collections */}
          <div className="craft-shadow-block isolate relative flex h-[320px] w-full max-w-[440px] flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl p-6 xl:h-[380px] xl:p-8 2xl:p-6">
            <img
              alt=""
              src="/craft/images/mountain_green_bg.CF36Dczn.png"
              className="absolute inset-0 -z-10 h-full w-full object-cover"
            />
            <div className="flex flex-col gap-2 text-center">
              <h3 className="craft-h5">Collections</h3>
              <p className="text-[15px] leading-[140%] text-[#03030280]">
                For structured tracking
                <br />
                and rich data
              </p>
            </div>
            <div className="relative h-full w-full">
              <div className="flex w-[500px] flex-col gap-4 overflow-hidden rounded-2xl border border-[#0303020a]">
                <div className="w-full space-y-2 rounded-[4px] bg-[#F4F4F5] p-3">
                  <div className="craft-font-ui flex w-full gap-2 text-[12px] text-[#1F222599]">
                    <div className="w-[34px] text-center">#</div>
                    <div className="flex-1">Aa Title</div>
                    <div className="flex-1">≡ Author</div>
                    <div className="flex-1">Type</div>
                  </div>
                  <div className="craft-font-ui flex flex-col rounded-[8px] border border-[#E1E1E1] bg-white">
                    <div className="flex h-[32px] items-center border-b border-[#E1E1E1]">
                      <div className="flex w-[34px] items-center justify-center">
                        <ChevronMini className="h-[12px] w-[12px] rotate-90" />
                      </div>
                      <div className="mx-2 flex flex-1 items-center gap-[10px]">
                        <span className="w-fit rounded-[4px] bg-orange-100 px-[5px] text-[12px] font-semibold text-orange-400">
                          Essentials
                        </span>
                        <span className="text-[11px] text-[#1F222599]">···</span>
                      </div>
                    </div>
                    {COLLECTIONS_ROWS.map((row) => (
                      <div
                        key={row.index}
                        className="flex h-[32px] items-center border-b border-[#E1E1E1] text-[12px]"
                      >
                        <div className="flex h-[32px] w-[34px] items-center justify-center border-r border-[#E1E1E1] text-[#03030259]">
                          {row.index}
                        </div>
                        <div className="relative flex h-full flex-1 items-center overflow-hidden border-r border-[#E1E1E1] px-2">
                          <div className="flex items-center gap-[10px] whitespace-nowrap">
                            <img
                              src="/craft/images/DocPreview.C2V_ncKq.svg"
                              alt=""
                              width={13}
                              height={14}
                              className="max-w-none"
                            />
                            <span>{row.title}</span>
                          </div>
                        </div>
                        <div className="relative flex h-full flex-1 items-center overflow-hidden border-r border-[#E1E1E1] px-2">
                          <span className="whitespace-nowrap text-[#030302a6]">{row.author}</span>
                        </div>
                        <div className="relative flex h-full flex-1 items-center overflow-hidden px-2">
                          <span className="rounded-[4px] bg-orange-100 px-[5px] text-[12px] font-semibold text-orange-400">
                            {row.type}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialQuote
        name="Deanna"
        quote="Craft is the one tool you need for everything — effortless organization, smooth navigation, and a workspace that adapts to your needs."
        avatarInitial="D"
        avatarBg="bg-[#fde99b]"
        align="left"
      />

      {/* CUSTOMIZATION */}
      <section
        id="craft-customize"
        className="relative mx-auto flex w-full flex-col items-center gap-20 py-12 lg:py-[60px]"
      >
        <div className="pointer-events-none absolute top-0 z-0 h-[546px] w-screen overflow-hidden lg:-top-[100px] lg:h-[720px] xl:-top-[200px] xl:h-[880px] 2xl:-top-[200px] 2xl:h-[1010px]">
          <img
            alt=""
            src="/craft/images/papers-combined-lg.DPyevoFT.png"
            draggable={false}
            className="h-full w-full object-contain select-none"
          />
        </div>

        <div className="relative z-10 flex w-full flex-col items-center gap-[120px] lg:gap-[60px]">
          <div className="mx-auto flex flex-col items-center gap-4">
            <span className="craft-h4 text-[#030302a6]">Customization</span>
            <h2 className="craft-h2 text-center md:w-auto">Make it unmistakably yours</h2>
            <GlassButton
              href="#craft-customize"
              className="mt-4"
              ariaLabel="Learn more about customizing Craft"
            >
              Learn more
            </GlassButton>
          </div>

          <div className="relative -mx-[calc((100vw-100%)/2)] h-[163px] w-screen overflow-hidden lg:h-[220px] xl:h-[280px]">
            <div className="flex h-full gap-7 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {COVER_THEMES.map((theme) => (
                <div
                  key={theme.name}
                  className="h-full w-[119px] shrink-0 overflow-hidden rounded-3xl lg:w-[160px] xl:w-[204px]"
                >
                  <img
                    alt={theme.name}
                    src={theme.image}
                    draggable={false}
                    className="h-full w-full rounded-xl object-cover select-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TestimonialQuote
        name="Leo"
        quote="Craft is way more functional than Apple or Google Notes while being much easier to use than Notion."
        avatarSrc="/craft/images/leo_tohyama.8kCkI5DU.png"
        avatarBg="bg-[#fde99b]"
        align="right"
      />
    </>
  )
}
