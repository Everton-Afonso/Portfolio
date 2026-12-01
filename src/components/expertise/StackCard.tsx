import {
  Bug,
  Code,
  Gauge,
  Plug,
  ShieldCheck,
  ShoppingCart,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { motion, useReducedMotion, useTransform, type MotionValue } from 'motion/react'
import { useLocalizedText } from '@/hooks/useLocalization'
import type { ExpertiseIcon, ExpertiseItem } from '@/types/expertise'

const ICONS: Record<ExpertiseIcon, LucideIcon> = {
  code: Code,
  'shopping-cart': ShoppingCart,
  plug: Plug,
  gauge: Gauge,
  bug: Bug,
  users: Users,
  shield: ShieldCheck,
}

const pad = (value: number) => String(value).padStart(2, '0')

interface StackCardProps {
  item: ExpertiseItem
  index: number
  total: number
  progress: MotionValue<number>
}


export function StackCard({ item, index, total, progress }: StackCardProps) {
  const localized = useLocalizedText()
  const reduce = useReducedMotion()
  const Icon = ICONS[item.icon]

  const targetScale = 1 - (total - 1 - index) * 0.04
  const scale = useTransform(progress, [index / total, 1], [1, reduce ? 1 : targetScale])

  return (
    <div
      className="sticky pb-5 md:pb-8"
      style={{ top: `calc(var(--stack-top) + ${index * 1.25}rem)` }}
    >
      <motion.article
        style={{ scale }}
        className="group relative isolate origin-top overflow-hidden rounded-[1.75rem] border border-border bg-card p-6 shadow-[0_-30px_60px_-30px_rgb(0_0_0/0.7)] sm:p-8 md:min-h-[24rem] md:p-12"
      >
        {/* Warm light leaking from the top edge. */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-8 right-4 -z-10 select-none font-display text-[9rem] font-semibold leading-none tracking-[-0.06em] text-foreground/[0.04] md:-bottom-16 md:text-[16rem]"
        >
          {pad(index + 1)}
        </span>

        <div className="flex items-start justify-between gap-6">
          <span className="label-mono text-muted-foreground">
            <span className="text-accent-text">{pad(index + 1)}</span> / {pad(total)}
          </span>

          <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 ease-out-strong group-hover:-rotate-12 group-hover:scale-110 md:size-16">
            <Icon aria-hidden className="size-5 md:size-7" />
          </span>
        </div>

        <div className="mt-10 grid gap-5 md:mt-20 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-12">
          <h3 className="text-balance font-display text-4xl font-medium leading-[0.95] tracking-[-0.04em] text-foreground md:text-6xl">
            {localized(item.title)}
          </h3>
          <p className="max-w-[44ch] text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {localized(item.description)}
          </p>
        </div>
      </motion.article>
    </div>
  )
}