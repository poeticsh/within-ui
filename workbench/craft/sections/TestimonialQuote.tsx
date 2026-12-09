export interface TestimonialQuoteProps {
  name: string
  quote: string
  avatarSrc?: string
  avatarInitial?: string
  avatarBg?: string
  align?: 'left' | 'right'
}

export function TestimonialQuote({
  name,
  quote,
  avatarSrc,
  avatarInitial,
  avatarBg = 'bg-[#fde99b]',
  align = 'left',
}: TestimonialQuoteProps) {
  return (
    <div className="relative z-10 mx-auto w-full max-w-[1080px] px-4 py-8 md:px-12 md:py-0">
      <div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:gap-10">
        <div
          className={`flex items-center gap-6 md:w-[280px] md:shrink-0 ${
            align === 'right' ? 'md:order-1 md:flex-row-reverse' : ''
          }`}
        >
          <div
            className={`relative flex h-[56px] w-[56px] shrink-0 items-center justify-center overflow-hidden rounded-full border-[1.4px] border-black/9 shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)] ${avatarBg}`}
          >
            {avatarSrc ? (
              <img
                alt={`${name} avatar`}
                src={avatarSrc}
                width={56}
                height={56}
                draggable={false}
                className="h-full w-full object-cover select-none"
              />
            ) : (
              <p className="text-[12px] font-medium text-[#030302]">{avatarInitial}</p>
            )}
          </div>
          <p className="max-w-[120px] text-[18px] leading-[1.4] tracking-[-0.03em] text-[#030302bf] md:text-[20px]">
            {name}
          </p>
          <div className="hidden h-px flex-1 bg-black/20 md:block" />
        </div>
        <blockquote className="craft-font-serif relative text-center text-[24px] leading-normal font-normal tracking-[-0.04em] italic md:flex-1 md:text-left md:text-[32px]">
          <span className="md:absolute md:-left-4">“</span>
          {'\u202F'}
          {quote}
          <span>”</span>
        </blockquote>
      </div>
    </div>
  )
}
