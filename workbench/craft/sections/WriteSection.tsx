import { useState } from 'react'
import { GlassButton, HomeMiniIcon } from '../CraftIcons'
import { WRITE_FEATURES } from '../data'

const INITIAL_TODOS = [
  { id: 'bread', text: 'Perfect Bread Recipe', tag: 'Cooking', done: false },
  { id: 'starter', text: 'Feed Starter', tag: 'Inbox', done: false },
  { id: 'barcelona', text: 'Book Tickets to Barcelona', tag: 'Travel', done: false },
  { id: 'restaurants', text: 'Find Restaurants to Try', tag: 'Travel', done: false },
]

const INITIAL_INGREDIENTS = [
  { id: 'flour', text: '500g Bread Flour', done: false },
  { id: 'water', text: '350g Lukewarm Water', done: false },
  { id: 'starter', text: '100g Active Sourdough Starter', done: false },
  { id: 'salt', text: '10g Of Salt', done: false },
]

export function WriteSection() {
  const [todos, setTodos] = useState(INITIAL_TODOS)
  const [ingredients, setIngredients] = useState(INITIAL_INGREDIENTS)

  const toggleTodo = (id: string) =>
    setTodos((list) => list.map((item) => (item.id === id ? { ...item, done: !item.done } : item)))

  const toggleIngredient = (id: string) =>
    setIngredients((list) => list.map((item) => (item.id === id ? { ...item, done: !item.done } : item)))

  return (
    <section
      id="craft-write"
      className="craft-shadow-block isolate relative flex flex-col gap-6 overflow-hidden rounded-3xl px-5 py-6 md:flex-row-reverse md:gap-8 md:rounded-[32px] md:p-8 lg:gap-10 lg:p-10 xl:p-12 2xl:mx-auto 2xl:max-w-[1240px]"
    >
      {/* Periwinkle textured paper backdrop */}
      <div className="absolute inset-0 -z-10 rounded-[32px] bg-[#b8caf5]" />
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

      {/* Right column: copy + features */}
      <div className="relative flex flex-1 flex-col md:pl-2 lg:px-6 lg:py-2">
        <div className="flex flex-col gap-2 md:gap-4">
          <div className="craft-h4 text-sm text-[#030302bf] md:text-base">Write</div>
          <h3 className="craft-h3 text-2xl md:text-3xl lg:text-4xl">
            From first thought
            <br className="hidden lg:block" /> to final form
          </h3>
          <p className="craft-p text-sm text-[#030302bf] md:text-base">
            In Craft, your writing moves with you — capture ideas instantly across all your devices, then refine them
            when you’re ready. Transform quick iPhone notes into documents you’re proud to share.
          </p>
        </div>

        <GlassButton href="#craft-write" className="mt-6 md:mt-8" ariaLabel="Learn more about writing in Craft">
          Learn more
        </GlassButton>

        <div className="mt-6 flex flex-col gap-4 md:mt-8 md:grid md:grid-cols-2 md:gap-6 lg:mt-10 lg:gap-x-10 lg:gap-y-8">
          {WRITE_FEATURES.map((feat) => (
            <div key={feat.label} className="flex items-center gap-3 md:gap-4">
              <img
                src={feat.icon}
                alt=""
                aria-hidden="true"
                width={48}
                height={48}
                draggable={false}
                className="inline-block h-[28px] w-[28px] max-w-none shrink-0 object-contain align-middle md:h-[32px] md:w-[32px] lg:h-[36px] lg:w-[36px] xl:h-[40px] xl:w-[40px]"
              />
              <p className="font-medium">{feat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Left column: layered floating Todo + Peach Sourdough doc windows */}
      <div className="relative md:w-auto md:max-w-[896px] md:min-w-[340px]">
        <div className="relative h-[476px] max-w-[896px] space-y-5 md:h-[415px] lg:h-[536px] lg:w-[440px] lg:max-w-none xl:h-[636px] xl:w-[528px]">
          {/* Back window: Todo */}
          <div className="craft-shadow-block flex h-[390px] w-[360px] flex-col space-y-3 overflow-hidden rounded-3xl border border-[#0303021f] bg-[#F5F5F7] px-[16px] py-[13px] lg:h-[440px] lg:w-[400px] xl:h-[480px] xl:w-[440px]">
            <div className="flex h-7 w-full items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="h-[14px] w-[14px] rounded-full bg-[#0000000D]" />
                <span className="h-[14px] w-[14px] rounded-full bg-[#0000000D]" />
                <span className="h-[14px] w-[14px] rounded-full bg-[#0000000D]" />
              </div>
              <div className="flex gap-1">
                <div className="h-7 w-[35px] rounded-[8px] bg-[#0000000A]">
                  <HomeMiniIcon />
                </div>
                <p className="craft-font-ui flex items-center rounded-[8px] bg-[#00000014] px-5 py-[5px] text-[12px] text-[#030302e6]">
                  Todo
                </p>
              </div>
              <div className="h-[16px] w-[56px]" />
            </div>

            <div className="relative h-full overflow-hidden rounded-[12px] border border-[#03030217] bg-white p-6 shadow-[0_4px_12px_0_rgba(0,0,0,0.10)] md:p-8">
              {todos.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleTodo(item.id)}
                  className="craft-font-ui flex h-fit w-full cursor-pointer items-start gap-[10px] py-[3px] text-left"
                >
                  <span
                    className={`mt-[4px] flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-[4px] ${
                      item.done ? 'bg-[#54A3FF]' : 'border-[2px] border-[#0000001F]'
                    }`}
                  >
                    {item.done && <span className="text-[9.5px] font-bold text-white">✓</span>}
                  </span>
                  <div className="flex flex-1 flex-wrap items-center gap-[10px]">
                    <span
                      className={`text-[15px] tracking-[-0.0165em] ${
                        item.done ? 'text-[#03030240] line-through' : 'text-[#030302e6]'
                      }`}
                    >
                      {item.text}
                    </span>
                    <span className="rounded-[4px] bg-[#0000000A] px-[5px] py-[2px] text-[12px] text-[#1F222599]">
                      {item.tag}
                    </span>
                  </div>
                </button>
              ))}
              <p className="craft-font-ui py-2 text-[15px] leading-[150%] tracking-[-0.0165em] text-[#030302e6]">
                Bourdain’s been on my mind again. Not just the food, the knives, the back-of-the-kitchen grit — but how
                he moved through the world. Curious. Sharp. Honest. Flawed in a way that made sense. I miss that kind of
                honesty.
              </p>
              <div className="pointer-events-none absolute right-0 bottom-3 hidden h-[180px] w-full bg-gradient-to-b from-white/0 to-white sm:block" />
            </div>
          </div>

          {/* Front overlapping peach window: My Sourdough Bread */}
          <div className="craft-shadow-block absolute bottom-[-4px] left-[16px] z-10 flex h-[380px] w-[340px] flex-col space-y-3 overflow-hidden rounded-3xl border border-[#0303021f] bg-[#FFDBC5] px-[16px] py-[13px] lg:left-[42px] lg:h-[420px] lg:w-[400px] xl:h-[480px] xl:w-[480px]">
            <div className="flex h-7 w-full items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="h-[14px] w-[14px] rounded-full bg-[#0000000D]" />
                <span className="h-[14px] w-[14px] rounded-full bg-[#0000000D]" />
                <span className="h-[14px] w-[14px] rounded-full bg-[#0000000D]" />
              </div>
              <div className="flex gap-1">
                <div className="h-7 w-[35px] rounded-[8px] bg-[#0000000A]">
                  <HomeMiniIcon />
                </div>
                <p className="craft-font-ui flex items-center rounded-[8px] bg-[#00000014] px-5 py-[5px] text-[12px] text-[#030302e6]">
                  My Sourdough Bread
                </p>
              </div>
              <div className="h-[16px] w-[56px]" />
            </div>

            <div className="relative h-full overflow-hidden rounded-[12px] border border-[#03030217] bg-[#FFF5EC] p-6 shadow-[0_4px_12px_0_rgba(0,0,0,0.08)] md:p-7">
              <p className="craft-font-ui pb-3 text-[20px] font-semibold tracking-[-0.02em] text-[#030302]">
                My Sourdough Bread
              </p>
              <div className="space-y-1">
                {ingredients.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleIngredient(item.id)}
                    className="craft-font-ui flex h-fit w-full cursor-pointer items-start gap-[10px] py-[2px] text-left"
                  >
                    <span
                      className={`mt-[4px] flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-[4px] ${
                        item.done ? 'bg-[#54A3FF]' : 'border-[1.5px] border-[#00000026]'
                      }`}
                    >
                      {item.done && <span className="text-[9.5px] font-bold text-white">✓</span>}
                    </span>
                    <span
                      className={`text-[15px] tracking-[-0.0165em] ${
                        item.done ? 'text-[#03030240] line-through' : 'text-[#030302e6]'
                      }`}
                    >
                      {item.text}
                    </span>
                  </button>
                ))}
              </div>
              <p className="craft-font-ui mt-5 text-[15px] leading-[155%] tracking-[-0.015em] text-[#030302e6]">
                Start in the morning. Grab a big bowl and toss in 500g of bread flour (or all-purpose, don’t overthink
                it) with 350g of lukewarm water. Stir it into a shaggy mess. You’re not kneading, just mixing. Cover the
                bowl and walk away for 30–45 minutes. Let the flour and water get to know each other, this is the
                autolyse, where the magic begins.
              </p>
              <div className="pointer-events-none absolute right-0 bottom-0 h-[120px] w-full bg-gradient-to-b from-[#FFF5EC]/0 to-[#FFF5EC]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
