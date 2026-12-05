import { PoeticMark, PoeticWordmark } from '@poetic/ui'

export default function Polarity() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-2">
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-black/10 bg-[#fafafa] p-4 text-[#171717]">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#737373]">
          <span>Paper Polarity</span>
          <span>#171717 on #fafafa</span>
        </div>
        <div className="flex items-center justify-between gap-4 py-2">
          <PoeticWordmark className="h-8" />
          <PoeticMark className="h-7" />
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#737373]">
          <a href="/brand/poetic-wordmark-paper.svg" download className="underline decoration-black/20 underline-offset-2 hover:text-[#171717]">
            wordmark-paper.svg
          </a>
          <span>·</span>
          <a href="/brand/poetic-mark-paper.svg" download className="underline decoration-black/20 underline-offset-2 hover:text-[#171717]">
            mark-paper.svg
          </a>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/12 bg-[#080808] p-4 text-[#fafafa]">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#a3a3a3]">
          <span>Ink Polarity</span>
          <span>#fafafa on #080808</span>
        </div>
        <div className="flex items-center justify-between gap-4 py-2">
          <PoeticWordmark className="h-8" />
          <PoeticMark className="h-7" />
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#a3a3a3]">
          <a href="/brand/poetic-wordmark-ink.svg" download className="underline decoration-white/25 underline-offset-2 hover:text-[#fafafa]">
            wordmark-ink.svg
          </a>
          <span>·</span>
          <a href="/brand/poetic-wordmark-ink.png" download className="underline decoration-white/25 underline-offset-2 hover:text-[#fafafa]">
            wordmark-ink.png
          </a>
        </div>
      </div>
    </div>
  )
}
