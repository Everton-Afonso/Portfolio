import { useSocialLinks } from '@/hooks/useSocialLinks'
import { cn } from '@/lib/utils'

interface SocialLinksProps {
  className?: string
}

/**
 * Icon links to the configured social profiles. Links without a value
 * (see `.env.example`) are hidden instead of pointing nowhere.
 */
export function SocialLinks({ className }: SocialLinksProps) {
  const links = useSocialLinks()

  if (links.length === 0) return null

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
          className="inline-flex size-9 items-center justify-center rounded-full border border-transparent text-muted-foreground transition-[transform,color,border-color] duration-160 ease-out hover:border-foreground/15 hover:text-foreground active:scale-[0.94]"
        >
          <Icon className="size-4" aria-hidden />
        </a>
      ))}
    </div>
  )
}
