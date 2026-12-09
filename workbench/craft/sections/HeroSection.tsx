import { GlassButton } from '../CraftIcons'

export function HeroSection() {
  return (
    <div className="relative flex h-[calc(92vh-72px)] max-h-[1100px] min-h-[680px] flex-col md:min-h-[440px] lg:min-h-[540px] xl:min-h-[600px] 2xl:min-h-[710px]">
      <section className="craft-shadow-block isolate relative flex h-full w-full grow flex-col items-center overflow-hidden rounded-3xl">
        {/* Sky gradient + paper grain base */}
        <div className="craft-shadow-block absolute inset-0 h-full w-full overflow-hidden rounded-3xl">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 rounded bg-gradient-to-b from-[#9ed4ef] to-[#d1eef9]" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white opacity-30" />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-50 mix-blend-overlay"
              style={{
                backgroundImage: 'var(--craft-paper-texture)',
                backgroundRepeat: 'repeat',
                backgroundSize: '298px 211px',
                backgroundPosition: 'top left',
              }}
            />
          </div>
        </div>

        {/* Decorative clouds, outline wordmark, and 5 torn-paper shreds */}
        <div className="h-full min-h-fit w-full">
          <div className="relative h-full md:min-h-[600px]">
            <div className="absolute inset-0">
              <div
                aria-hidden="true"
                className="absolute -bottom-22 -left-[220px] z-[22] aspect-[7/4] w-[360px] md:top-60 md:bottom-auto lg:-left-[260px] lg:w-[480px]"
              >
                <img
                  alt=""
                  src="/craft/images/cloud.DFpU39Sd.png"
                  draggable={false}
                  className="absolute inset-0 transform-gpu select-none"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-[260px] z-[22] aspect-[7/4] w-[360px] md:top-20 lg:-right-[260px] lg:w-[480px]"
              >
                <img
                  alt=""
                  src="/craft/images/cloud.DFpU39Sd.png"
                  draggable={false}
                  className="absolute inset-0 transform-gpu select-none"
                />
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 h-[600px]">
              {/* Giant faint CRAFT outline behind headline */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute bottom-[280px] left-[-5.5%] hidden h-full w-[110%] items-end justify-center md:flex">
                  <span
                    aria-hidden="true"
                    className="block h-[269px] w-[1441px] shrink-0 bg-current text-[#03030240]"
                    style={{
                      mask: 'url("/craft/images/logo-outline.svg") center / contain no-repeat',
                      WebkitMask: 'url("/craft/images/logo-outline.svg") center / contain no-repeat',
                    }}
                  />
                </div>
              </div>

              {/* 5 masked torn-paper collage pieces */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl">
                {/* 1. Perforated white notebook paper sheet */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-[-242px] left-[-20px] mx-auto aspect-[6/4] w-[1010px] scale-110 rotate-[10deg] overflow-hidden isolate"
                >
                  <div className="craft-paper-sheet-mask h-full w-full">
                    <div className="h-full w-full bg-[#F7F7F7]" />
                  </div>
                </div>

                {/* 2. Periwinkle left torn mountain */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-[-230px] left-1/2 ml-[-260px] aspect-[8/5] h-[628px] w-[737px] rotate-[36deg] overflow-hidden isolate md:bottom-[-280px] md:ml-[-818.5px] md:rotate-[15deg]"
                >
                  <div className="craft-paper-blob-square-mask h-full w-full">
                    <div className="h-full w-full bg-[#b8caf5]" />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full mix-blend-overlay select-none"
                      style={{
                        backgroundImage: 'var(--craft-paper-texture)',
                        backgroundRepeat: 'repeat',
                        backgroundSize: '298px 211px',
                        backgroundPosition: 'left top',
                      }}
                    />
                  </div>
                </div>

                {/* 3. Black ink paper tear on right */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-[180px] left-1/2 ml-[310px] hidden aspect-[6/3] w-[405px] scale-x-[-1] rotate-180 overflow-hidden isolate md:block"
                >
                  <div className="craft-paper-ufo-mask h-full w-full">
                    <div className="h-full w-full bg-white" />
                    <img
                      alt=""
                      src="/craft/images/paper-black.DOjuNQ5m.png"
                      draggable={false}
                      className="absolute inset-0 h-full w-full translate-y-[100px] scale-[1.2] select-none"
                    />
                  </div>
                </div>

                {/* 4. Torn grey paper peak with white rim */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-[-160px] left-1/2 ml-[-444px] aspect-[6/4] w-[600px] skew-x-6 rotate-[34deg] overflow-hidden isolate md:bottom-[-70px] md:ml-[-11.5px] md:w-[815px]"
                >
                  <div className="craft-paper-flat-back-mask h-full w-full">
                    <div className="h-full w-full bg-white" />
                  </div>
                  <div className="craft-paper-flat-front-mask h-full w-full">
                    <div className="h-full w-full bg-zinc-200" />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full mix-blend-overlay select-none"
                      style={{
                        backgroundImage: 'var(--craft-paper-texture)',
                        backgroundRepeat: 'repeat',
                        backgroundSize: '298px 211px',
                        backgroundPosition: 'left top',
                      }}
                    />
                  </div>
                </div>

                {/* 5. Yellow ruled notebook tear on bottom-right */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-[-10px] left-1/2 z-20 ml-[-220px] aspect-[8/5] w-[700px] rotate-[174deg] overflow-hidden isolate md:bottom-[-240px] md:ml-0 md:w-[900px] xl:ml-[70px]"
                >
                  <div className="craft-paper-blob-mask h-full w-full">
                    <div className="h-full w-full bg-white" />
                    <img
                      alt=""
                      src="/craft/images/paper-notebook.Cve_EX37.webp"
                      draggable={false}
                      className="absolute inset-0 h-full w-full object-cover select-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Headline, CTA, and app window */}
            <div className="relative z-20 flex h-full w-full flex-col items-start gap-12 overflow-y-clip px-6 pt-0 pb-0 md:gap-[188px] md:px-12 md:pt-[120px]">
              <div className="absolute inset-x-0 top-[clamp(180px,12vh,220px)] bottom-[460px] flex flex-col items-center justify-center">
                <div className="relative z-50 mx-auto flex flex-col items-center gap-10">
                  <h1 className="craft-h1 w-full max-w-[318px] text-center md:w-[666px] md:max-w-full">
                    Your space for notes, tasks, and big ideas
                  </h1>
                  <GlassButton href="#craft-download">Try Craft Free</GlassButton>
                </div>
              </div>

              <div className="absolute right-0 bottom-[-320px] left-0 z-40 mx-auto w-full max-w-[min(316px,45vh)] md:bottom-0 md:w-[660px] md:max-w-none lg:w-[788px] xl:bottom-[-80px] xl:w-[880px] 2xl:bottom-[-100px] 2xl:w-[1044px]">
                <div className="md:block md:overflow-hidden md:rounded-t-[16px] md:border md:border-black/10 md:bg-white/80 md:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)] md:backdrop-blur-md">
                  <img
                    alt="Craft workspace showing Joe's Space with Reading List, Workout Routine, Weekend Trip, and Lecture Notes"
                    src="/craft/images/hero-screenshot-desktop-full-new.BzMrZCp2.png"
                    draggable={false}
                    className="w-full drop-shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
