import { cn } from '@/lib/utils'

interface MarqueeProps {
  items: readonly string[]
  className?: string
}

/**
 * Slow, continuous band of large type. Purely decorative (the same content is
 * listed accessibly in the stack section), pauses on hover and stops under
 * reduced motion.
 */
export function Marquee({ items, className }: MarqueeProps) {
  const sequence = [...items, ...items]

  return (
    <div
      aria-hidden
      className={cn('marquee-mask overflow-hidden border-y border-border py-6 md:py-8', className)}
    >
      <ul className="marquee-track flex w-max animate-marquee items-center">
        {sequence.map((item, index) => (
          <li key={`${item}-${index}`} className="flex items-center">
            <span
              className={cn(
                'whitespace-nowrap px-6 text-4xl leading-none tracking-[-0.035em] md:px-10 md:text-6xl',
                index % 2 === 0
                  ? 'font-display font-medium text-foreground'
                  : 'font-serif italic text-muted-foreground',
              )}
            >
              {item}
            </span>
            <span className="size-2 rotate-45 bg-primary md:size-2.5" />
          </li>
        ))}
      </ul>
    </div>
  )
}
