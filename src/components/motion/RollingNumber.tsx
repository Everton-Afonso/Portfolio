import { cn } from '@/lib/utils'

const DIGITS = Array.from({ length: 20 }, (_, index) => index % 10)

interface RollingNumberProps {
  value: number
  /** Starts the roll when true. */
  active: boolean
  /** Delay (ms) before the first digit moves. */
  delay?: number
  className?: string
}

/**
 * Odometer-style number: every digit spins at least one full turn before
 * landing, rightmost digits settling last. Pure CSS transforms; reduced
 * motion shows the value without spinning. Purely visual — pair it with an
 * accessible text value.
 */
export function RollingNumber({ value, active, delay = 0, className }: RollingNumberProps) {
  const digits = String(value).split('').map(Number)

  return (
    <span aria-hidden className={cn('inline-flex tabular-nums', className)}>
      {digits.map((digit, index) => (
        <span key={index} className="relative inline-block h-[1em] overflow-hidden leading-none min-w-[28px] md:min-w-[43px]">
          <span
            className="roll-col flex flex-col"
            style={{
              transform: `translateY(${active ? -(10 + digit) : 0}em)`,
              transitionDelay: `${delay + index * 140}ms`,
            }}
          >
            {DIGITS.map((n, i) => (
              <span key={i} className="block h-[1em] leading-none">
                {n}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  )
}
