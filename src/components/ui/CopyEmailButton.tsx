import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'

export function CopyEmailButton({ email }: { email: string }) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-12 items-center gap-2 rounded-full border border-foreground/15 px-5 text-sm text-foreground transition-[border-color,transform] duration-200 hover:border-foreground/40 active:scale-[0.97] md:h-14"
    >
      <span className="relative inline-flex size-4 items-center justify-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={copied ? 'check' : 'copy'}
            initial={{ opacity: 0, scale: 0.5, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.5, filter: 'blur(4px)' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
            className="inline-flex"
          >
            {copied ? (
              <Check aria-hidden className="size-4 text-accent-text" />
            ) : (
              <Copy aria-hidden className="size-4" />
            )}
          </motion.span>
        </AnimatePresence>
      </span>

      <span aria-live="polite">{copied ? t('footer.copied') : t('footer.copy')}</span>
    </button>
  )
}
