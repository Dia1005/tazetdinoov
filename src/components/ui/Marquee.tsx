/** Lime ticker strip — decorative; duplicated text is hidden from assistive tech. */
export function Marquee({ text }: { text: string }) {
  const chunk = (
    <span className="flex shrink-0 items-center">
      {Array.from({ length: 4 }, (_, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6">{text}</span>
          <span className="inline-block h-3 w-3 rounded-full border-2 border-obsidian" />
        </span>
      ))}
    </span>
  )
  return (
    <div className="relative z-[2] -rotate-[1.5deg] overflow-hidden bg-lime py-4 text-obsidian md:py-5">
      <p className="sr-only">{text}</p>
      <div
        aria-hidden
        className="display flex w-max text-[clamp(1.25rem,0.8rem+1.6vw,2.25rem)] tracking-[-0.03em] motion-safe:animate-[marquee_28s_linear_infinite]"
      >
        {chunk}
        {chunk}
      </div>
    </div>
  )
}
