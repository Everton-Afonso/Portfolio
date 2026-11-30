import { Reveal } from '@/components/layout/Reveal'
import { Rule } from '@/components/layout/Rule'
import { SplitText } from '@/components/layout/SplitText'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  /** Two-digit section index, e.g. "01". */
  index: string
  eyebrow: string
  title: string
  description?: string
  className?: string
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('mb-14 md:mb-24', className)}>
      <Rule />

      <div className="grid gap-6 pt-6 md:pt-8 lg:grid-cols-12 lg:gap-8">
        <Reveal className="label-mono flex items-baseline gap-3 text-muted-foreground lg:col-span-3 lg:pt-3">
          <span className="text-accent-text">({index})</span>
          <span>{eyebrow}</span>
        </Reveal>

        <div className="lg:col-span-9">
          <h2 className="text-balance font-display text-title font-medium text-foreground">
            <SplitText text={title} />
          </h2>

          {description ? (
            <Reveal delay={150}>
              <p className="mt-6 max-w-[52ch] text-pretty text-base leading-relaxed text-muted-foreground md:mt-8 md:text-lg">
                {description}
              </p>
            </Reveal>
          ) : null}
        </div>
      </div>
    </div>
  )
}
