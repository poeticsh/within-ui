import { useRef } from 'react'
import { CAPABILITIES, PEOPLE_CARDS } from '../data'

export function FeaturesAndPeople() {
  const scrollRef = useRef<HTMLDivElement>(null)

  // Order matching initial desktop viewport framing on craft.do (Tom partially off-left, Ana/Gagan/Amity/Aaron centered, Seoyoung partially off-right)
  const cards = PEOPLE_CARDS

  return (
    <>
      {/* 5 hand-drawn capability icons */}
      <section className="mx-auto flex w-full flex-col gap-12 px-6 py-12 md:gap-[60px] md:px-0 md:py-[60px]">
        <div className="mx-auto flex flex-col items-center gap-4">
          <h2 className="craft-h3 text-center md:w-auto">
            Craft isn’t just for one thing, <br />
            it’s for <span className="italic">your</span> things.
          </h2>
        </div>
        <div className="mx-auto grid w-fit grid-cols-2 gap-12 md:grid-cols-5 md:gap-12 lg:gap-20">
          {CAPABILITIES.map((cap, idx) => (
            <div
              key={cap.label}
              className={`flex flex-col items-center gap-4 ${idx === CAPABILITIES.length - 1 ? 'col-span-full md:col-span-1' : ''}`}
            >
              <img
                src={cap.icon}
                alt=""
                aria-hidden="true"
                width={48}
                height={48}
                draggable={false}
                className="inline-block h-[48px] w-[48px] max-w-none shrink-0 object-contain align-middle"
              />
              <p className="text-[16px] font-medium">{cap.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How people use Craft horizontal showcase */}
      <div className="flex flex-col gap-12 py-[60px] lg:gap-[60px]">
        <h2 className="craft-h2 text-center">How people use Craft</h2>
        <div className="relative -mx-[calc((100vw-100%)/2)] h-[557px] w-screen overflow-hidden lg:h-[621px]">
          <div
            ref={scrollRef}
            className="flex h-full items-start gap-[60px] overflow-x-auto px-6 pb-8 [scrollbar-width:none] md:px-0 [&::-webkit-scrollbar]:hidden"
            style={{ marginLeft: '-170px' }}
          >
            {cards.map((person) => (
              <div
                key={`${person.name}-${person.role}`}
                className="flex h-full w-[200px] shrink-0 flex-col gap-[56px] rounded-3xl md:w-[240px] lg:gap-[60px]"
              >
                <div className="craft-shadow-block relative h-[250px] w-full overflow-hidden rounded-3xl md:h-[300px]">
                  <img
                    alt={person.name}
                    src={person.bg}
                    draggable={false}
                    className="h-full w-full rounded-3xl object-cover select-none"
                  />
                  {person.portrait && (
                    <img
                      alt={person.name}
                      src={person.portrait}
                      draggable={false}
                      className="absolute bottom-0 h-[95%] w-full rounded-3xl object-contain object-bottom select-none"
                    />
                  )}
                </div>
                <div className="flex flex-col gap-6">
                  <p className="text-center text-[16px] leading-[140%] font-medium tracking-[-0.02em] uppercase">
                    {person.role}
                  </p>
                  <p className="craft-quote text-center text-[24px] leading-[1.2]">{person.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
