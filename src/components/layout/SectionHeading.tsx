import { Reveal } from '@/components/layout/Reveal'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  /** Position of the section on the page, rendered as an editorial index ("02"). */
  index?: number
  eyebrow?: string
  title: string
  description?: string
  className?: string
}

/**
 * Editorial section header: an index rule on top, then a large title on the
 * left and the supporting copy on the right (stacked on small screens).
 * The whole block is one reveal — one entrance per container.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn('mb-14 md:mb-20', className)}>
      <div className="flex items-center justify-between gap-6 border-t border-foreground/15 pt-4">
        {eyebrow ? (
          <span className="label inline-flex items-center gap-2 text-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
            {eyebrow}
          </span>
        ) : (
          <span />
        )}

        {typeof index === 'number' ? (
          <span aria-hidden className="label tabular">
            {String(index).padStart(2, '0')}
          </span>
        ) : null}
      </div>

      <div className="mt-8 grid gap-6 md:mt-10 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2 className="font-display text-display-xl font-medium text-foreground text-balance lg:col-span-7">
          {title}
        </h2>

        {description ? (
          <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  )
}
