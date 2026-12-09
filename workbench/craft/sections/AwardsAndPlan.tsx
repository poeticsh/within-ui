import { useState } from 'react'
import { GlassButton } from '../CraftIcons'
import { AWARDS } from '../data'
import { TestimonialQuote } from './TestimonialQuote'

interface PlanTask {
  id: string
  text: string
  done: boolean
  inbox?: boolean
  today?: boolean
}

const INITIAL_TASKS: PlanTask[] = [
  { id: 'pack', text: 'Pack bags', done: true },
  { id: 'tickets', text: 'Print tickets', done: false, inbox: true, today: true },
  { id: 'ooo', text: 'Set vacation auto-reply email', done: false, inbox: true },
]

export function AwardsAndPlan() {
  const [tasks, setTasks] = useState<PlanTask[]>(INITIAL_TASKS)

  const toggleTask = (id: string) =>
    setTasks((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  return (
    <>
      {/* 4 tilted awards */}
      <section className="flex flex-col items-center py-[60px]">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {AWARDS.map((award) => (
            <div
              key={award.title}
              className="flex h-[197px] w-[240px] flex-col items-center gap-6 py-2 lg:h-[205px] lg:gap-8 xl:h-[214px]"
            >
              <img
                alt={award.title}
                src={award.image}
                draggable={false}
                className="h-[74px] w-auto select-none"
              />
              <div className="flex h-full flex-col gap-2 pb-4">
                <div className="craft-p text-center font-medium">{award.title}</div>
                <div className="text-center text-[15px] leading-[140%] text-[#030302bf]">{award.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <TestimonialQuote
        name="Amity Sensei"
        quote="I can make my notes not only functional but visually pleasing — which really motivates me to stay organized."
        avatarSrc="/craft/images/amity_sensei.DOSvpmdq.png"
        avatarBg="bg-[#fde99b]"
        align="right"
      />

      {/* PLAN card */}
      <div id="craft-plan" className="my-12 lg:my-15">
        <div className="craft-shadow-block isolate relative flex flex-col gap-6 overflow-hidden rounded-3xl p-6 md:gap-8 md:rounded-[32px] md:p-8 lg:gap-10 lg:p-10 xl:flex-row xl:p-12 2xl:mx-auto 2xl:max-w-[1240px]">
          <div className="absolute inset-0 -z-10 rounded-[32px] bg-[#fde99b]" />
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

          {/* Left copy */}
          <div className="relative flex flex-1 flex-col md:pl-2 lg:px-6 lg:py-2 xl:py-6">
            <div className="flex flex-col gap-2 md:gap-4">
              <div className="craft-h4 text-sm text-[#030302bf] md:text-base">Plan</div>
              <h3 className="craft-h3 text-2xl md:text-3xl lg:text-4xl">Planning that doesn’t feel like work</h3>
              <p className="craft-p text-sm text-[#030302bf] md:text-base">
                Keep your ideas and tasks together where they belong. Craft embeds tasks directly in your documents,
                keeping your best thinking connected to what needs to get done.
              </p>
            </div>
            <GlassButton href="#craft-plan" className="mt-6 md:mt-8" ariaLabel="Learn more about planning in Craft">
              Learn more
            </GlassButton>
          </div>

          {/* Right 2x2 grid */}
          <div className="relative md:w-auto md:max-w-[896px]">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 xl:h-[672px] xl:w-[652px]">
              {/* Calendar */}
              <div className="craft-shadow-block relative flex flex-col justify-between overflow-hidden rounded-[12px] bg-white/90 p-4 xl:p-6">
                <div className="flex items-center gap-4">
                  <img
                    src="/craft/images/Calendar.C1iOYIYy.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-[32px] w-[32px] shrink-0 xl:h-[40px] xl:w-[40px]"
                  />
                  <p className="font-medium text-[#030302]">Calendar</p>
                </div>
                <div className="craft-font-ui mt-6 w-full rounded-[18px] bg-[#DBEDFE] px-[19.5px] py-[18px]">
                  <p className="text-[20px] font-medium">8 Dec</p>
                  <p className="text-[24px] font-medium text-[#0087FF]">Today</p>
                  <p className="text-[19px] font-medium text-[#1111114D]">Tuesday</p>
                </div>
              </div>

              {/* Tasks */}
              <div className="craft-shadow-block relative flex flex-col justify-between overflow-hidden rounded-[12px] bg-white/90 p-4 xl:p-6">
                <div className="flex items-center gap-4">
                  <img
                    src="/craft/images/Todo.C2W75X2H.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-[32px] w-[32px] shrink-0 xl:h-[40px] xl:w-[40px]"
                  />
                  <p className="font-medium text-[#030302]">Tasks</p>
                </div>
                <div className="w-full">
                  <div className="py-4">
                    {tasks.map((task) => (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => toggleTask(task.id)}
                        className="craft-font-ui flex h-fit w-full cursor-pointer items-start gap-[10px] py-[3px] text-left"
                      >
                        <span
                          className={`mt-[4px] flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-[4px] ${
                            task.done ? 'bg-[#54A3FF]' : 'border-[2px] border-[#0000001F]'
                          }`}
                        >
                          {task.done && <span className="text-[9.5px] font-bold text-white">✓</span>}
                        </span>
                        <div className="flex flex-1 flex-wrap gap-[10px]">
                          <span
                            className={`text-[15px] tracking-[-0.0165em] ${
                              task.done ? 'text-[#03030240] line-through' : 'text-[#030302e6]'
                            }`}
                          >
                            {task.text}
                          </span>
                          {(task.inbox || task.today) && (
                            <div className="flex items-center gap-[6px]">
                              {task.inbox && (
                                <span className="rounded-[4px] bg-[#0000000A] px-[5px] py-[2px] text-[12px] text-[#1F222599]">
                                  Inbox
                                </span>
                              )}
                              {task.today && (
                                <span className="flex items-center gap-[2px] rounded-[4px] bg-[#DBEDFE] px-[5px] py-[2px] text-[12px] text-[#0087FF]">
                                  <svg className="h-[10px] w-[10px]" fill="none" viewBox="0 0 11 12">
                                    <path
                                      d="m1.08936 11.3965c-.220219 0-.408208-.1826-.408208-.4028v-8.92681c0-.48877.2417-.76806.612308-.93457.4082-.182613.72509-.273922 1.56299-.273922 1.99267 0 3.23339.972172 5.12402.972172.92383 0 1.41797-.22559 1.68115-.22559.31152 0 .55858.1665.55858.45654v5.45166c0 .49414-.24168.77344-.61229.93994-.4082.18262-.71973.27393-1.55762.27393-1.89062 0-3.13672-.97217-5.12402-.97217-.78955 0-1.29443.19336-1.42871.25244v2.98638c0 .2255-.18262.4028-.4082.4028z"
                                      fill="#0087ff"
                                    />
                                  </svg>
                                  Today
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="flex w-fit items-center gap-[6px] rounded-[8px] bg-[#DBEDFE] p-2">
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-[17px] w-[17px]">
                      <path
                        d="M2.55469 14.6641C0.867188 14.6641 -0.0078125 13.7969 -0.0078125 12.125V2.61719C-0.0078125 0.945312 0.867188 0.078125 2.55469 0.078125H12.0156C13.7031 0.078125 14.5781 0.945312 14.5781 2.61719V12.125C14.5781 13.7891 13.7031 14.6641 12.0156 14.6641H2.55469ZM2.64844 13.1328H11.9219C12.6406 13.1328 13.0469 12.75 13.0469 11.9922V2.74219C13.0469 1.98438 12.6406 1.60938 11.9219 1.60938H2.64844C1.92188 1.60938 1.52344 1.98438 1.52344 2.74219V11.9922C1.52344 12.75 1.92188 13.1328 2.64844 13.1328ZM6.45312 11.0703C6.16406 11.0703 5.9375 10.9531 5.72656 10.6797L3.88281 8.42969C3.75 8.26562 3.67969 8.09375 3.67969 7.90625C3.67969 7.51562 3.97656 7.21094 4.35938 7.21094C4.59375 7.21094 4.78125 7.29688 4.96875 7.53906L6.42188 9.39062L9.50781 4.4375C9.67188 4.17188 9.88281 4.04688 10.1172 4.04688C10.4844 4.04688 10.8281 4.30469 10.8281 4.6875C10.8281 4.86719 10.7344 5.05469 10.6328 5.21875L7.14062 10.6797C6.97656 10.9297 6.73438 11.0703 6.45312 11.0703Z"
                        fill="#0087FF"
                      />
                    </svg>
                    <span className="craft-font-ui text-[16px] leading-none font-medium text-[#0087FF]">Add Task</span>
                  </div>
                </div>
              </div>

              {/* Journal */}
              <div className="craft-shadow-block relative flex flex-col justify-between overflow-hidden rounded-[12px] bg-white/90 p-4 xl:p-6">
                <div className="flex items-center gap-4">
                  <img
                    src="/craft/images/Doc.CMOzOASe.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-[32px] w-[32px] shrink-0 xl:h-[40px] xl:w-[40px]"
                  />
                  <p className="font-medium text-[#030302]">Journal</p>
                </div>
                <div className="relative mt-4 h-[189px] overflow-hidden rounded-[12px] border border-[#03030217] bg-white px-[19px] py-[23px] shadow-[0_4px_12px_0_rgba(0,0,0,0.10)]">
                  <div className="pointer-events-none absolute right-0 bottom-3 h-[170px] w-[57px] bg-gradient-to-r from-white/0 to-white" />
                  <p className="craft-font-ui pb-2 text-[20px] font-bold text-[#030302e6]">Today</p>
                  <hr className="border-black/10" />
                  <div className="mt-6 flex flex-col gap-5">
                    <svg
                      width="214"
                      height="29"
                      viewBox="0 0 214 29"
                      fill="none"
                      overflow="visible"
                      aria-hidden="true"
                      className="craft-font-ui h-[29px] max-w-none shrink-0"
                    >
                      <rect x="0.5" y="0.5" width="23" height="27" rx="3.5" fill="white" stroke="#D2D2D2" />
                      <rect x="3" y="4" width="1.5" height="1.5" rx="0.75" fill="#B1B1B1" />
                      <rect x="5.5" y="4" width="6.5" height="1.5" rx="0.75" fill="#D9D9D9" />
                      <rect x="3" y="6.5" width="1.5" height="1.5" rx="0.75" fill="#B1B1B1" />
                      <rect x="5.5" y="6.5" width="6.5" height="1.5" rx="0.75" fill="#D9D9D9" />
                      <rect x="3" y="9" width="1.5" height="1.5" rx="0.75" fill="#B1B1B1" />
                      <rect x="5.5" y="9" width="6.5" height="1.5" rx="0.75" fill="#D9D9D9" />
                      <rect x="3" y="14" width="17" height="1.5" rx="0.75" fill="#D9D9D9" />
                      <rect x="3" y="16.5" width="17" height="1.5" rx="0.75" fill="#D9D9D9" />
                      <rect x="28" width="38" height="14" rx="4" fill="black" fillOpacity="0.04" />
                      <rect x="28.5" y="0.5" width="37" height="13" rx="3.5" stroke="black" strokeOpacity="0.06" />
                      <text x="47" y="10.6" textAnchor="middle" fontSize="9.6" fill="black" fillOpacity="0.7">
                        12:30
                      </text>
                      <rect x="68.75" y="7.11" width="3.45" height="0.83" fill="black" fillOpacity="0.7" />
                      <rect x="75" width="38" height="14" rx="4" fill="black" fillOpacity="0.04" />
                      <rect x="75.5" y="0.5" width="37" height="13" rx="3.5" stroke="black" strokeOpacity="0.06" />
                      <text x="94" y="10.6" textAnchor="middle" fontSize="9.6" fill="black" fillOpacity="0.7">
                        13:00
                      </text>
                      <rect x="115.75" y="7.11" width="3.45" height="0.83" fill="black" fillOpacity="0.7" />
                      <text x="122.8" y="11.1" fontSize="12" fontWeight="600" fill="black" fillOpacity="0.7">
                        Zoom with Lena
                      </text>
                      <text x="28.3" y="27" fontSize="10" fill="black" fillOpacity="0.35">
                        Attendees · ✓ Lena · Organizer Anton
                      </text>
                    </svg>
                    <p className="craft-font-ui w-[309px] py-0 text-[13px] leading-[150%] tracking-[0.126px] text-[#030302e6]">
                      This note isn’t urgent. It’s observational. <br />
                      Its job is to hold fragments of the day — thoughts
                    </p>
                  </div>
                </div>
              </div>

              {/* Reminders */}
              <div className="craft-shadow-block relative flex flex-col justify-between overflow-hidden rounded-[12px] bg-white/90 p-4 xl:p-6">
                <div className="flex items-center gap-4">
                  <img
                    src="/craft/images/Clock.BUhxAqaD.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-[32px] w-[32px] shrink-0 xl:h-[40px] xl:w-[40px]"
                  />
                  <p className="font-medium text-[#030302]">Reminders</p>
                </div>
                <div className="mt-6 space-y-1">
                  <div className="flex min-h-[28px] items-start text-[16px] leading-[140%]">
                    <div className="craft-font-ui w-[42px] font-medium text-[#dfb720]">12:30</div>
                    <div className="w-[16px] text-[#987e1b]">
                      <svg aria-hidden="true" viewBox="0 0 1000 1000" className="inline-block h-[1em] w-[1em]">
                        <circle cx="500" cy="620" r="82" fill="currentColor" />
                      </svg>
                    </div>
                    <div className="craft-font-ui flex-1">Zoom with Lena: final trip details</div>
                  </div>
                  <div className="flex min-h-[28px] items-start text-[16px] leading-[140%]">
                    <div className="craft-font-ui w-[42px] font-medium text-[#dfb720]">17:10</div>
                    <div className="w-[16px] text-[#987e1b]">
                      <svg aria-hidden="true" viewBox="0 0 1000 1000" className="inline-block h-[1em] w-[1em]">
                        <circle cx="500" cy="620" r="82" fill="currentColor" />
                      </svg>
                    </div>
                    <div className="craft-font-ui flex-1">Check this Craft page</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
