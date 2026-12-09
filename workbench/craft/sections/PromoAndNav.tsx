import { useState } from 'react'
import { CraftWordmark } from '../CraftIcons'

const PRODUCT_MENU = [
  { label: 'Write', desc: 'From quick notes to polished docs', href: '#craft-write' },
  { label: 'Plan', desc: 'Tasks, calendar, and daily notes', href: '#craft-plan' },
  { label: 'Organize', desc: 'Spaces, folders, tags, and collections', href: '#craft-organize' },
  { label: 'Customize', desc: 'Themes, covers, and styling', href: '#craft-customize' },
]

const COMMUNITY_MENU = [
  { label: 'Reddit Community', desc: 'Discuss, share, and explore', href: '#craft-community' },
  { label: 'Slack', desc: 'Get the inside track on new features', href: '#craft-community' },
  { label: 'X / Twitter', desc: 'Stay up to date on our latest releases', href: '#craft-community' },
  { label: 'YouTube', desc: 'Tips, tutorials, and feature deep dives', href: '#craft-community' },
]

export function PromoAndNav() {
  const [openMenu, setOpenMenu] = useState<'product' | 'community' | null>(null)

  return (
    <>
      <div data-promo-banner="" style={{ display: 'contents' }}>
        <a
          href="#craft-pricing"
          id="promo-banner-header"
          className="sticky top-0 z-50 block h-[47px] overflow-hidden bg-[#0c3328] no-underline"
        >
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                'linear-gradient(to right, #06211a 0%, #0c3328 30%, #124236 50%, #0c3328 70%, #06211a 100%)',
            }}
          />
          <img
            src="/craft/images/snowflakes-banner.svg"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-[240px] opacity-80 select-none [mask-image:linear-gradient(to_right,black_15%,transparent_30%)] md:opacity-100 md:[mask-image:none]"
          />
          <img
            src="/craft/images/snowflakes-banner.svg"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute inset-y-0 right-0 h-full w-[240px] -scale-x-100 opacity-80 select-none [mask-image:linear-gradient(to_right,black_15%,transparent_30%)] md:opacity-100 md:[mask-image:none]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay"
            style={{
              backgroundImage: 'var(--craft-paper-texture)',
              backgroundRepeat: 'repeat',
              backgroundSize: '298px 211px',
              backgroundPosition: 'top left',
            }}
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-35 mix-blend-overlay"
          >
            <filter id="craft-winter-grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
              <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#craft-winter-grain)" />
          </svg>
          <div className="flex h-full flex-row items-center justify-center gap-6">
            <p className="craft-font-serif hidden px-3 font-normal tracking-[-0.03em] text-[#efe6d2] md:block md:text-[20px] md:leading-[28px]">
              <span
                style={{
                  background:
                    'radial-gradient(ellipse at center, #d9952a 17%, #e8b050 45%, #f0c870 65%, #f5d890 83%, #fae8b0 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  paddingBottom: 3,
                }}
              >
                Winter Sale
              </span>{' '}
              <span className="italic">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="inline size-[0.9em] align-[-0.1em]"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>{' '}
                Get up to 40% off Craft Plus and Family
              </span>
            </p>
            <p className="craft-font-serif block px-3 text-center text-[16px] leading-[120%] font-normal tracking-[-0.03em] text-[#efe6d2] md:hidden">
              <span
                style={{
                  background:
                    'radial-gradient(ellipse at center, #d9952a 17%, #e8b050 45%, #f0c870 65%, #f5d890 83%, #fae8b0 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  paddingBottom: 3,
                }}
              >
                Winter Sale
              </span>{' '}
              <span className="italic">→ Up to 40% off</span>
            </p>
          </div>
        </a>
      </div>

      <header
        onMouseLeave={() => setOpenMenu(null)}
        className="craft-nav-width craft-glass-border craft-glass-shadow craft-glass-bg fixed top-[64px] right-0 left-0 z-50 backdrop-blur-[4px] transition-[backdrop-filter] duration-100 ease-in-out md:top-[72px]"
        style={{ borderRadius: 26 }}
      >
        <div className="flex flex-col">
          <div className="flex h-[52px] items-center justify-between py-2 pr-2 pl-4">
            <div className="flex items-center gap-2">
              <a href="#/craft" className="flex rounded-full p-1 text-[#030302]" aria-label="Craft Logo">
                <CraftWordmark className="h-[20px] w-[100px] text-[#030302]" />
              </a>
            </div>

            <nav aria-label="Main navigation" className="hidden items-center gap-5 md:flex">
              <ul className="flex items-center gap-4">
                <li>
                  <button
                    type="button"
                    onClick={() => setOpenMenu((m) => (m === 'product' ? null : 'product'))}
                    onMouseEnter={() => setOpenMenu('product')}
                    aria-expanded={openMenu === 'product'}
                    className="cursor-pointer text-[16px] text-[#030302] transition-colors duration-200 hover:text-[#030302a6]"
                  >
                    Product
                  </button>
                </li>
                <li className="hidden lg:block">
                  <a
                    href="#craft-imagine"
                    onMouseEnter={() => setOpenMenu(null)}
                    className="cursor-pointer text-[16px] text-[#030302] transition-colors duration-200 hover:text-[#030302a6]"
                  >
                    Imagine
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setOpenMenu((m) => (m === 'community' ? null : 'community'))}
                    onMouseEnter={() => setOpenMenu('community')}
                    aria-expanded={openMenu === 'community'}
                    className="cursor-pointer text-[16px] text-[#030302] transition-colors duration-200 hover:text-[#030302a6]"
                  >
                    Community
                  </button>
                </li>
                <li>
                  <a
                    href="#craft-pricing"
                    onMouseEnter={() => setOpenMenu(null)}
                    className="cursor-pointer text-[16px] text-[#030302] transition-colors duration-200 hover:text-[#030302a6]"
                  >
                    Pricing
                  </a>
                </li>
                <li className="hidden lg:block">
                  <a
                    href="#craft-write"
                    onMouseEnter={() => setOpenMenu(null)}
                    className="cursor-pointer text-[16px] text-[#030302] transition-colors duration-200 hover:text-[#030302a6]"
                  >
                    Learn
                  </a>
                </li>
                <li className="hidden lg:block">
                  <a
                    href="#craft-download"
                    onMouseEnter={() => setOpenMenu(null)}
                    className="cursor-pointer text-[16px] text-[#030302] transition-colors duration-200 hover:text-[#030302a6]"
                  >
                    Download
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Account navigation" className="hidden items-center gap-4 md:flex">
              <ul className="flex items-center gap-3">
                <li>
                  <a
                    href="#craft-download"
                    className="hidden cursor-pointer text-[16px] text-[#030302] transition-colors duration-200 hover:text-[#030302a6] md:block"
                  >
                    Log in
                  </a>
                </li>
                <li>
                  <a
                    href="#craft-download"
                    className="inline-flex h-[36px] w-fit items-center justify-center rounded-full bg-[#030302] px-[14px] py-2 font-medium whitespace-nowrap text-white shadow-sm transition-all duration-200 hover:bg-[#030302bf]"
                  >
                    <span>Try Craft Free</span>
                  </a>
                </li>
              </ul>
            </nav>

            <div className="flex items-center gap-2 pr-3 md:hidden">
              <a
                href="#craft-download"
                className="inline-flex h-[36px] w-fit items-center justify-center rounded-full bg-[#030302] px-[15.2px] py-2 text-[13px] font-medium whitespace-nowrap text-white shadow-sm"
              >
                Try Craft Free
              </a>
            </div>
          </div>

          {openMenu && (
            <div className="hidden border-t border-black/8 px-6 py-4 md:grid md:grid-cols-4 md:gap-4">
              {(openMenu === 'product' ? PRODUCT_MENU : COMMUNITY_MENU).map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpenMenu(null)}
                  className="rounded-2xl p-3 transition-colors hover:bg-black/5"
                >
                  <div className="text-[15px] font-medium text-[#030302]">{item.label}</div>
                  <div className="mt-0.5 text-[13px] text-[#03030280]">{item.desc}</div>
                </a>
              ))}
            </div>
          )}
        </div>
      </header>
    </>
  )
}
