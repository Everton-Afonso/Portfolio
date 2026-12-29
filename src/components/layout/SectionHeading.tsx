import { Reveal } from '@/components/layout/Reveal'
import { SplitText } from '@/components/layout/SplitText'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  className?: string
}

export function SectionHeading({ title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn('mb-14 md:mb-24', className)}>
      <div className="pt-6 md:pt-8 text-center">
        <div className="lg:col-span-9">
          <h2 className="text-balance font-display text-title font-medium text-foreground">
            <SplitText text={title} />
          </h2>

          {description ? (
            <Reveal delay={150}>
              <p className="text-center mt-6 text-pretty text-base leading-relaxed text-muted-foreground md:mt-8 md:text-lg">
                {description}
              </p>
            </Reveal>
          ) : null}
        </div>
      </div>
    </div>
  )
}
