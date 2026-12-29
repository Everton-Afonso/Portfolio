import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { cn } from '@/lib/utils'

export function CopyEmailButton({ email }: { email: string }) {
  const { t } = useTranslation()
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    window.clearTimeout(timer.current)

    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
      timer.current = window.setTimeout(() => setStatus('idle'), 1800)
    } catch {
      // Clipboard blocked (insecure context, denied permission): select the
      // address on the page so it can be copied by hand, and say so.
      const target = document.querySelector('[data-copy-source]')
      const selection = window.getSelection()
      if (target && selection) {
        const range = document.createRange()
        range.selectNodeContents(target)
        selection.removeAllRanges()
        selection.addRange(range)
      }
      setStatus('failed')
      timer.current = window.setTimeout(() => setStatus('idle'), 4000)
    }
  }

  const copied = status === 'copied'
  const message =
    status === 'copied' ? t('footer.copied') : status === 'failed' ? t('footer.copyFailed') : ''

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-12 items-center gap-2 rounded-full border border-foreground/15 px-5 text-sm text-foreground transition-[border-color,transform] duration-200 hover:border-foreground/40 active:scale-[0.97] md:h-14"
      >
        {/* Both icons stay mounted and cross-fade, so the swap never jumps. */}
        <span className="relative inline-flex size-4 items-center justify-center">
          <Copy
            aria-hidden
            className={cn(
              'absolute size-4 transition-[opacity,transform] duration-300 ease-out-strong',
              copied && 'scale-50 opacity-0',
            )}
          />
          <Check
            aria-hidden
            className={cn(
              'absolute size-4 text-accent-text transition-[opacity,transform] duration-300 ease-out-strong',
              !copied && 'scale-50 opacity-0',
            )}
          />
        </span>

        <span>{copied ? t('footer.copied') : t('footer.copy')}</span>
      </button>

      <span role="status" className="sr-only">
        {message}
      </span>
    </>
  )
}
