import { ArrowUpRight } from 'lucide-react'

import { useSocialLinks } from '@/hooks/useSocialLinks'
import { cn } from '@/lib/utils'

interface SocialLinksProps {
  /** `icon`: compact round buttons. `text`: labelled links for larger areas. */
  variant?: 'icon' | 'text'
  /** Omit the e-mail link (when the address is already shown nearby). */
  hideEmail?: boolean
  className?: string
}

/**
 * Links to the configured social profiles. Links without a value
 * (see `.env.example`) are hidden instead of pointing nowhere.
 */
export function SocialLinks({ variant = 'icon', hideEmail = false, className }: SocialLinksProps) {
  const links = useSocialLinks().filter((link) => !hideEmail || link.id !== 'email')

  if (links.length === 0) return null

  if (variant === 'text') {
    return (
      <ul className={cn('flex flex-wrap items-center gap-x-8 gap-y-1', className)}>
        {links.map(({ id, label, href }) => (
          <li key={id}>
            <a
              href={href}
              target={id !== 'email' ? '_blank' : undefined}
              rel={id !== 'email' ? 'noreferrer noopener' : undefined}
              className="group inline-flex min-h-11 items-center gap-1.5 text-base opacity-70 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100"
            >
              <span className="link-underline">{label}</span>
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-300 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {links.map(({ id, label, href, Icon }) => (
        <a
          key={id}
          href={href}
          target={id !== 'email' ? '_blank' : undefined}
          rel={id !== 'email' ? 'noreferrer noopener' : undefined}
          aria-label={label}
          title={label}
          className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-[background-color,color,transform] duration-200 hover:bg-muted hover:text-foreground active:scale-[0.94]"
        >
          <Icon className="size-4" aria-hidden />
        </a>
      ))}
    </div>
  )
}
