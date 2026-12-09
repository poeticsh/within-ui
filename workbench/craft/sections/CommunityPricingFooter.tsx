import { AppleIcon, CraftWordmark, GlassButton } from '../CraftIcons'
import { FOOTER_COLUMNS } from '../data'

export function CommunityAndPricing() {
  return (
    <>
      {/* Stay in the loop */}
      <section
        id="craft-community"
        className="mx-auto flex w-full flex-col gap-[60px] py-12 lg:py-[60px]"
      >
        <div className="relative z-10 flex flex-col items-center gap-6">
          <h2 className="craft-h2 text-center md:w-auto">Stay in the loop</h2>
          <p className="craft-p max-w-2xl text-center text-[#030302a6]">
            Join the community and learn how other people get the most out of Craft.
          </p>
        </div>

        <div className="isolate relative flex items-center justify-center py-12 lg:py-10">
          <div
            aria-hidden="true"
            className="absolute top-28 z-0 aspect-[7/4] w-full max-w-[480px] md:-top-45 md:-left-16"
          >
            <img
              alt=""
              src="/craft/images/cloud.DFpU39Sd.png"
              draggable={false}
              className="absolute inset-0 transform-gpu select-none"
            />
          </div>

          <div className="z-10 flex flex-col items-center justify-center gap-10 md:grid md:grid-cols-2 md:grid-rows-2 md:gap-10 xl:flex xl:flex-row">
            {/* Reddit */}
            <a href="#craft-community" draggable={false}>
              <div className="craft-shadow-block relative flex h-[280px] w-[280px] cursor-pointer flex-col items-center gap-6 overflow-hidden rounded-3xl bg-[#FF4500] p-6 transition-all duration-150 hover:scale-105 xl:h-[248px] xl:w-[248px] 2xl:h-[280px] 2xl:w-[280px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-50 mix-blend-screen select-none"
                  style={{
                    backgroundImage: 'var(--craft-paper-texture)',
                    backgroundRepeat: 'repeat',
                    backgroundSize: '238.5px 170px',
                    backgroundPosition: 'left top',
                  }}
                />
                <div className="craft-social-icon-border z-10 flex h-[96px] w-[96px] items-center justify-center xl:h-[80px] xl:w-[80px] 2xl:h-[96px] 2xl:w-[96px]">
                  <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
                    <rect width="96" height="96" rx="24" fill="white" fillOpacity="0.14" />
                    <circle cx="70.6" cy="47.9" r="9.3" fill="white" />
                    <circle cx="25.3" cy="47.9" r="9.3" fill="white" />
                    <ellipse cx="48" cy="55.9" rx="26.6" ry="20" fill="white" />
                    <circle cx="35.6" cy="53.4" r="4.8" fill="#FF4500" />
                    <circle cx="60.4" cy="53.4" r="4.8" fill="#FF4500" />
                    <path
                      d="M38.8 62.6C40.4 66.5 44.1 69.2 48 69.2C51.9 69.2 55.6 66.5 57.2 62.6"
                      stroke="#172E35"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M48 36C48 30 52.8 26.6 58.6 26.6"
                      stroke="#172E35"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <circle cx="62.6" cy="26.6" r="6.6" fill="white" />
                  </svg>
                </div>
                <div className="z-10 flex flex-col items-center gap-2 text-center">
                  <h3 className="text-[16px] font-medium text-white uppercase">r/craftdocs</h3>
                  <p className="text-[16px] text-white opacity-60">Discuss, share, and explore</p>
                </div>
              </div>
            </a>

            {/* Slack */}
            <a href="#craft-community" draggable={false}>
              <div className="craft-shadow-block relative flex h-[280px] w-[280px] cursor-pointer flex-col items-center gap-6 overflow-hidden rounded-3xl bg-[#EFEFEF] p-6 transition-all duration-150 hover:scale-105 xl:h-[248px] xl:w-[248px] 2xl:h-[280px] 2xl:w-[280px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-50 mix-blend-screen select-none"
                  style={{
                    backgroundImage: 'var(--craft-paper-texture)',
                    backgroundRepeat: 'repeat',
                    backgroundSize: '238.5px 170px',
                    backgroundPosition: 'left top',
                  }}
                />
                <div className="craft-social-icon-border z-10 flex h-[96px] w-[96px] items-center justify-center bg-[#f0f0f0] xl:h-[80px] xl:w-[80px] 2xl:h-[96px] 2xl:w-[96px]">
                  <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
                    <rect width="96" height="96" rx="24" fill="white" fillOpacity="0.2" />
                    <path
                      d="M29.503 56.4595C29.503 60.1792 26.4966 63.1856 22.7769 63.1856C19.0571 63.1856 16.0508 60.1792 16.0508 56.4595C16.0508 52.7398 19.0571 49.7334 22.7769 49.7334H29.503V56.4595ZM32.866 56.4595C32.866 52.7398 35.8724 49.7334 39.5921 49.7334C43.3119 49.7334 46.3183 52.7398 46.3183 56.4595V73.2748C46.3183 76.9945 43.3119 80.0009 39.5921 80.0009C35.8724 80.0009 32.866 76.9945 32.866 73.2748V56.4595Z"
                      fill="#E01E5A"
                    />
                    <path
                      d="M39.5923 29.4532C35.8726 29.4532 32.8662 26.4468 32.8662 22.7271C32.8662 19.0073 35.8726 16.001 39.5923 16.001C43.3121 16.001 46.3184 19.0073 46.3184 22.7271V29.4532H39.5923ZM39.5923 32.8672C43.3121 32.8672 46.3184 35.8736 46.3184 39.5933C46.3184 43.313 43.3121 46.3194 39.5923 46.3194H22.7261C19.0064 46.3194 16 43.313 16 39.5933C16 35.8736 19.0064 32.8672 22.7261 32.8672H39.5923Z"
                      fill="#36C5F0"
                    />
                    <path
                      d="M66.5457 39.5933C66.5457 35.8736 69.5521 32.8672 73.2718 32.8672C76.9916 32.8672 79.9979 35.8736 79.9979 39.5933C79.9979 43.313 76.9916 46.3194 73.2718 46.3194H66.5457V39.5933ZM63.1827 39.5933C63.1827 43.313 60.1763 46.3194 56.4566 46.3194C52.7368 46.3194 49.7305 43.313 49.7305 39.5933V22.7271C49.7305 19.0073 52.7368 16.001 56.4566 16.001C60.1763 16.001 63.1827 19.0073 63.1827 22.7271V39.5933Z"
                      fill="#2EB67D"
                    />
                    <path
                      d="M56.4566 66.5487C60.1763 66.5487 63.1827 69.555 63.1827 73.2748C63.1827 76.9945 60.1763 80.0009 56.4566 80.0009C52.7368 80.0009 49.7305 76.9945 49.7305 73.2748V66.5487H56.4566ZM56.4566 63.1856C52.7368 63.1856 49.7305 60.1792 49.7305 56.4595C49.7305 52.7398 52.7368 49.7334 56.4566 49.7334H73.3228C77.0425 49.7334 80.0489 52.7398 80.0489 56.4595C80.0489 60.1792 77.0425 63.1856 73.3228 63.1856H56.4566Z"
                      fill="#ECB22E"
                    />
                  </svg>
                </div>
                <div className="z-10 flex flex-col items-center gap-2 text-center">
                  <h3 className="text-[16px] font-medium text-[#030302] uppercase">Slack</h3>
                  <p className="text-[16px] text-[#030302] opacity-60">Get the inside track on new features</p>
                </div>
              </div>
            </a>

            {/* X / Twitter */}
            <a href="#craft-community" draggable={false}>
              <div className="craft-shadow-block relative flex h-[280px] w-[280px] cursor-pointer flex-col items-center gap-6 overflow-hidden rounded-3xl bg-[#030302] p-6 transition-all duration-150 hover:scale-105 xl:h-[248px] xl:w-[248px] 2xl:h-[280px] 2xl:w-[280px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-70 mix-blend-screen select-none"
                  style={{
                    backgroundImage: 'var(--craft-paper-texture)',
                    backgroundRepeat: 'repeat',
                    backgroundSize: '238.5px 170px',
                    backgroundPosition: 'left top',
                  }}
                />
                <div className="craft-social-icon-border z-10 flex h-[96px] w-[96px] items-center justify-center rounded-3xl bg-gradient-to-tr from-[#1C1C1D] to-[#363634] xl:h-[80px] xl:w-[80px] 2xl:h-[96px] 2xl:w-[96px]">
                  <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
                    <path
                      d="M54.0949 43.1256L77.9243 16.0002H72.2795L51.5797 39.548L35.0592 16.0002H16L40.9877 51.612L16 80.0536H21.6448L43.4901 55.181L60.9408 80.0536H80M23.6821 20.1688H32.3541L72.2752 76.0898H63.6011"
                      fill="white"
                    />
                  </svg>
                </div>
                <div className="z-10 flex flex-col items-center gap-2 text-center">
                  <h3 className="text-[16px] font-medium text-white uppercase">@craftdocsapp</h3>
                  <p className="text-[16px] text-white opacity-60">Stay up to date on our latest releases</p>
                </div>
              </div>
            </a>

            {/* YouTube */}
            <a href="#craft-community" draggable={false}>
              <div className="craft-shadow-block relative flex h-[280px] w-[280px] cursor-pointer flex-col items-center gap-6 overflow-hidden rounded-3xl bg-white p-6 transition-all duration-150 hover:scale-105 xl:h-[248px] xl:w-[248px] 2xl:h-[280px] 2xl:w-[280px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-50 mix-blend-screen select-none"
                  style={{
                    backgroundImage: 'var(--craft-paper-texture)',
                    backgroundRepeat: 'repeat',
                    backgroundSize: '238.5px 170px',
                    backgroundPosition: 'left top',
                  }}
                />
                <div className="z-10 flex h-[96px] w-[96px] items-center justify-center bg-white xl:h-[80px] xl:w-[80px] 2xl:h-[96px] 2xl:w-[96px]">
                  <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
                    <rect x="0.5" y="0.5" width="95" height="95" rx="23.5" fill="black" fillOpacity="0.01" stroke="#F2F2F2" />
                    <path
                      d="M82.4947 30.87C81.6651 27.7702 79.2289 25.3342 76.1291 24.5045C70.5166 22.999 48 22.999 48 22.999C48 22.999 25.4837 22.999 19.8709 24.5045C16.7712 25.3342 14.3352 27.7702 13.5054 30.87C12 36.4828 12 48.2003 12 48.2003C12 48.2003 12 59.9179 13.5054 65.5307C14.3352 68.6304 16.7712 71.0664 19.8709 71.896C25.4837 73.4015 48 73.4015 48 73.4015C48 73.4015 70.5166 73.4015 76.1291 71.896C79.2289 71.0664 81.6651 68.6304 82.4947 65.5307C84.0003 59.9179 84.0003 48.2003 84.0003 48.2003C84.0003 48.2003 83.9942 36.4828 82.4947 30.87Z"
                      fill="#FF0000"
                    />
                    <path d="M40.793 58.999L59.4984 48.2003L40.793 37.4014V58.999Z" fill="white" />
                  </svg>
                </div>
                <div className="z-10 flex flex-col items-center gap-2 text-center">
                  <h3 className="text-[16px] font-medium text-[#030302] uppercase">@craftdocs</h3>
                  <p className="text-[16px] text-[#030302] opacity-60">Tips, tutorials, and feature deep dives</p>
                </div>
              </div>
            </a>
          </div>

          <div
            aria-hidden="true"
            className="absolute -bottom-55 -z-10 aspect-[7/4] w-full max-w-[480px] md:right-0 md:-bottom-65"
          >
            <img
              alt=""
              src="/craft/images/cloud.DFpU39Sd.png"
              draggable={false}
              className="absolute inset-0 -scale-x-100 transform-gpu select-none"
            />
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section
        id="craft-pricing"
        className="mx-auto flex w-full flex-col gap-15 px-0 py-12 lg:px-0 lg:py-15 xl:px-[80px] xl:py-15 xl:pb-[144px]"
      >
        <div className="mx-auto flex flex-col items-center gap-4">
          <span className="craft-h4 text-[#030302a6]">Pricing</span>
          <h2 className="craft-h2 text-center md:w-auto">Your pace, your plan</h2>
          <p className="craft-p max-w-[300px] text-center text-[#030302a6]">
            Use it now and then, or integrate it into your daily flow.
          </p>
        </div>

        <div className="relative mx-auto grid w-full grid-cols-1 gap-[40px] lg:grid-cols-2">
          {/* Free */}
          <div className="craft-shadow-block relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-[#03030217]">
            <div className="absolute inset-0 bg-white" />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-50 mix-blend-overlay"
              style={{
                backgroundImage: 'var(--craft-paper-texture)',
                backgroundRepeat: 'repeat',
                backgroundSize: '298px 211px',
                backgroundPosition: 'left top',
              }}
            />
            <div className="z-10 flex h-[340px] flex-col justify-between p-8 lg:h-[420px]">
              <div className="flex flex-col gap-[16px]">
                <h3 className="craft-h3 text-left">Free</h3>
                <h3 className="craft-font-serif text-[24px] leading-[100%] font-normal tracking-[-0.02em] md:text-[26px] lg:text-[28px] xl:text-[30px]">
                  Full access, great if you use it occasionally each week.
                </h3>
              </div>
              <div className="flex flex-col gap-6">
                <p>
                  <span className="craft-h2">₫0 </span>
                  <span className="text-[24px] text-[#03030280]">
                    /<span className="craft-font-serif">month</span>
                  </span>
                </p>
                <a
                  href="#craft-download"
                  className="inline-flex h-12 w-fit items-center justify-center rounded-full bg-[#030302] px-8 py-4 font-medium whitespace-nowrap text-white shadow-sm transition-all duration-200 hover:bg-[#030302bf]"
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>

          {/* Craft Plus */}
          <div className="craft-shadow-block relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-[#03030217] text-white">
            <div className="absolute inset-0 bg-[#030302]" />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-50 mix-blend-overlay"
              style={{
                backgroundImage: 'var(--craft-paper-texture)',
                backgroundRepeat: 'repeat',
                backgroundSize: '298px 211px',
                backgroundPosition: 'left top',
              }}
            />
            <div className="z-10 flex h-[340px] flex-col justify-between p-8 lg:h-[420px]">
              <div className="flex flex-col gap-[16px]">
                <div className="flex h-[48px] max-w-[258px] flex-row items-center gap-4">
                  <CraftWordmark className="h-[40px] w-fit text-white" />
                  <div className="flex h-[32px] max-w-[82px] items-center justify-center rounded-full bg-white px-4 py-1.5 text-[14px] font-bold text-[#030302] uppercase">
                    Plus
                  </div>
                </div>
                <h3 className="craft-font-serif text-[24px] leading-[100%] font-normal tracking-[-0.02em] md:text-[26px] lg:text-[28px] xl:text-[30px]">
                  Designed to effortlessly fit into your everyday flow.
                </h3>
              </div>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col">
                  <span className="text-[18px] font-semibold text-white/60 line-through">₫124,917</span>
                  <p>
                    <span className="craft-h2">₫74,950 </span>
                    <span className="text-[24px] text-white">
                      /<span className="craft-font-serif">month</span>
                    </span>
                  </p>
                </div>
                <a
                  href="#craft-download"
                  className="inline-flex h-12 w-[188px] items-center justify-center rounded-full bg-white px-8 py-4 font-medium whitespace-nowrap text-[#030302] transition-all duration-200 hover:bg-gray-200"
                >
                  Upgrade to Plus
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Mint CTA Banner */}
      <div
        id="craft-download"
        className="craft-shadow-block relative flex w-full flex-col gap-6 overflow-hidden rounded-[32px] border border-black/12 bg-[#9bd8a9] p-6 md:flex-row md:items-end md:gap-6 md:p-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-30 mix-blend-overlay"
          style={{
            backgroundImage: 'var(--craft-paper-texture)',
            backgroundRepeat: 'repeat',
            backgroundSize: '298px 211px',
            backgroundPosition: 'top left',
          }}
        />
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            alt=""
            src="/craft/images/download-card-vector.png"
            draggable={false}
            aria-hidden="true"
            className="h-full w-full object-cover object-right opacity-80 select-none"
          />
        </div>

        <div className="relative z-10 flex flex-1 flex-col gap-6">
          <h2 className="craft-font-serif text-[40px] leading-[1.1] font-normal tracking-[-0.03em] italic md:text-[56px]">
            Let’s get started
          </h2>
          <p className="craft-font-serif text-[28px] leading-[40px] font-normal tracking-[-0.04em] text-[#030302bf] md:text-[36px]">
            Start for free. No credit card required.
          </p>
        </div>

        <div className="relative z-10 flex flex-col items-end gap-5">
          <GlassButton href="#craft-download" className="!h-[56px] w-full !rounded-3xl !bg-white/40 sm:w-auto">
            Continue on web
          </GlassButton>
          <a
            href="#craft-download"
            className="inline-flex h-[56px] w-full items-center justify-center rounded-3xl bg-[#030302] px-8 py-4 font-medium whitespace-nowrap text-white shadow-sm transition-all duration-200 hover:bg-[#030302bf] sm:w-[320px]"
          >
            <span className="flex items-center gap-2">
              Download on the <AppleIcon className="inline-block h-5 w-5 shrink-0 align-middle" /> App Store
            </span>
          </a>
        </div>
      </div>
    </>
  )
}

export function CraftFooter() {
  return (
    <footer
      aria-labelledby="craft-footer-heading"
      className="relative mx-3 mt-12 mb-3 flex items-center justify-center overflow-hidden rounded-3xl bg-[#030302] px-6 md:mx-4 md:mt-[96px] md:mb-4 2xl:px-0"
    >
      <div className="absolute inset-0 z-0">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 mix-blend-screen select-none"
          style={{
            backgroundImage: 'var(--craft-paper-texture)',
            backgroundRepeat: 'repeat',
            backgroundSize: '298px 211px',
            backgroundPosition: 'left top',
          }}
        />
      </div>

      <h2 id="craft-footer-heading" className="sr-only">
        Footer
      </h2>

      <div className="z-10 flex w-full max-w-[1160px] flex-col gap-6 py-12 md:py-12 lg:gap-[48px] 2xl:py-[120px]">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-5 md:gap-10 lg:grid-cols-6">
          {FOOTER_COLUMNS.map((col, idx) => (
            <div key={col.heading} className={`contents`}>
              {idx === 4 && <div className="hidden py-1 lg:block" />}
              <div className="flex flex-col gap-1 py-1">
                <h3 className="text-[14px] font-medium tracking-[0.01em] text-white uppercase">{col.heading}</h3>
                <div className="my-2 h-[0.5px] w-full bg-white opacity-20" />
                <ul className="flex flex-col gap-1">
                  {col.links.map((item) => (
                    <li key={item.label} className="text-[14px] text-white/80">
                      {item.href ? (
                        <a href={item.href} className="inline-block py-0.5 text-white hover:underline">
                          {item.label}
                        </a>
                      ) : (
                        <div className="cursor-default py-0.5 text-white">{item.label}</div>
                      )}
                      {item.nested && (
                        <ul className="mt-1 flex flex-col gap-1 px-4">
                          {item.nested.map((sub) => (
                            <li key={sub.label} className="text-[14px] text-white/80">
                              <a href={sub.href} className="inline-block py-0.5 text-white hover:underline">
                                {sub.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                      {item.dividerAfter && <div className="my-2 h-[0.5px] w-full bg-white opacity-20" />}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <div className="my-2 h-[0.5px] w-full bg-white opacity-20" />
          <div className="flex flex-row-reverse items-center justify-between md:flex-row">
            <p className="w-[160px] text-[14px] text-white opacity-80 md:order-1 md:w-full md:text-base">
              © 2026 Craft Docs Limited, Inc. All rights reserved.
            </p>
            <div className="z-10 flex flex-wrap items-center justify-end gap-3 md:order-2 md:flex-nowrap md:gap-6">
              <button
                type="button"
                className="inline-flex h-8 cursor-pointer items-center justify-center rounded-full px-2 text-[16px] text-white transition-colors hover:bg-white/15"
              >
                English
              </button>
              <div className="flex flex-row gap-2">
                {/* Instagram */}
                <a
                  href="#craft-community"
                  aria-label="Instagram"
                  className="flex rounded-md border-[0.5px] border-white/30 p-[3px] text-white transition-transform hover:scale-110"
                >
                  <svg className="h-6 w-6" viewBox="2 2 20 20" fill="currentColor">
                    <path d="M12.0027 3.99902C9.82843 3.99902 9.55556 4.00852 8.70158 4.04736C7.84929 4.08636 7.26752 4.22119 6.75847 4.41903C6.23192 4.62336 5.78525 4.89669 5.34026 5.34152C4.89493 5.7862 4.62139 6.23252 4.41624 6.75852C4.21776 7.26736 4.08265 7.84886 4.0443 8.70019C4.0061 9.55352 3.99609 9.82636 3.99609 11.999C3.99609 14.1717 4.00577 14.4435 4.04446 15.2969C4.08366 16.1485 4.21859 16.7299 4.4164 17.2385C4.62106 17.7647 4.89459 18.211 5.33975 18.6557C5.78459 19.1007 6.23125 19.3747 6.75747 19.579C7.26685 19.7769 7.84879 19.9117 8.70092 19.9507C9.55489 19.9895 9.82759 19.999 12.0017 19.999C14.1762 19.999 14.4482 19.9895 15.3022 19.9507C16.1545 19.9117 16.7369 19.7769 17.2463 19.579C17.7727 19.3747 18.2187 19.1007 18.6635 18.6557C19.1088 18.211 19.3824 17.7647 19.5875 17.2387C19.7843 16.7299 19.9194 16.1484 19.9594 15.297C19.9978 14.4437 20.0078 14.1717 20.0078 11.999C20.0078 9.82635 19.9978 9.55369 19.9594 8.70036C19.9194 7.84869 19.7843 7.26736 19.5875 6.75869C19.3824 6.23252 19.1088 5.78619 18.6635 5.34152C18.2182 4.89652 17.7728 4.62319 17.2458 4.41902C16.7354 4.22119 16.1533 4.08636 15.301 4.04736C14.447 4.00852 14.1751 3.99902 12.0002 3.99902H12.0027ZM12.0027 7.89069C9.73218 7.89069 7.89132 9.73019 7.89132 11.999C7.89132 14.2679 9.73218 16.1065 12.0027 16.1065C14.2732 16.1065 16.1134 14.2679 16.1134 11.999C16.1134 9.73019 14.2731 7.89069 12.0025 7.89069H12.0027ZM12.0027 9.33236C13.4765 9.33236 14.6714 10.5262 14.6714 11.999C14.6714 13.4717 13.4765 14.6657 12.0027 14.6657C10.5288 14.6657 9.33406 13.4717 9.33406 11.999C9.33406 10.5262 10.5288 9.33236 12.0027 9.33236Z" />
                  </svg>
                </a>
                {/* YouTube */}
                <a
                  href="#craft-community"
                  aria-label="YouTube"
                  className="flex rounded-md border-[0.5px] border-white/30 p-[3px] text-white transition-transform hover:scale-110"
                >
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21.582,6.186c-0.23-0.86-0.908-1.538-1.768-1.768C18.254,4,12,4,12,4S5.746,4,4.186,4.418 c-0.86,0.23-1.538,0.908-1.768,1.768C2,7.746,2,12,2,12s0,4.254,0.418,5.814c0.23,0.86,0.908,1.538,1.768,1.768 C5.746,20,12,20,12,20s6.254,0,7.814-0.418c0.861-0.23,1.538-0.908,1.768-1.768C22,16.254,22,12,22,12S22,7.746,21.582,6.186z M10,15.464V8.536L16,12L10,15.464z" />
                  </svg>
                </a>
                {/* X */}
                <a
                  href="#craft-community"
                  aria-label="X"
                  className="flex rounded-md border-[0.5px] border-white/30 p-[3px] text-white transition-transform hover:scale-110"
                >
                  <svg className="h-6 w-6" viewBox="-4 -4 20 20" fill="currentColor">
                    <path d="M7.23448 5.07857L11.6034 0H10.5681L6.77457 4.40965L3.74465 0H0.25L4.83183 6.66818L0.25 11.9938H1.28536L5.29148 7.3371L8.49129 11.9938H11.9859L7.23422 5.07857H7.23448ZM5.81641 6.72692L5.35217 6.06292L1.65842 0.779407H3.24868L6.22958 5.04337L6.69381 5.70737L10.5686 11.2499H8.97837L5.81641 6.72718V6.72692Z" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a
                  href="#craft-community"
                  aria-label="LinkedIn"
                  className="flex rounded-md border-[0.5px] border-white/30 p-[3px] text-white transition-transform hover:scale-110"
                >
                  <svg className="h-6 w-6" viewBox="-3 -3 18 18" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M11.7782 11.7782H9.40391V7.73424C9.40391 6.62549 8.98261 6.00589 8.10503 6.00589C7.15035 6.00589 6.65156 6.65068 6.65156 7.73424V11.7782H4.3634V4.07451H6.65156V5.1122C6.65156 5.1122 7.33955 3.83915 8.97433 3.83915C10.6084 3.83915 11.7782 4.83698 11.7782 6.9007V11.7782ZM1.63362 3.06577C0.854224 3.06577 0.222656 2.42925 0.222656 1.64421C0.222656 0.85918 0.854224 0.222656 1.63362 0.222656C2.41302 0.222656 3.04421 0.85918 3.04421 1.64421C3.04421 2.42925 2.41302 3.06577 1.63362 3.06577ZM0.452112 11.7782H2.83808V4.07451H0.452112V11.7782Z"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
