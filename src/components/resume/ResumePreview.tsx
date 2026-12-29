import { useTranslation } from 'react-i18next'

import type { Locale } from '@/types/locale'

const LINE_WIDTHS = [
  ['100%', '86%', '72%'],
  ['92%', '64%'],
  ['80%', '58%'],
] as const

interface ResumePreviewProps {
  locale: Locale
}

/** Stylised first page of the PDF — decorative, so hidden from assistive tech. */
export function ResumePreview({ locale }: ResumePreviewProps) {
  const { t } = useTranslation()
  const sections = t('resume.previewSections', { returnObjects: true }) as string[]

  return (
    <div
      aria-hidden
      className="relative flex aspect-[1/1.25] w-full flex-col overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-card-hover"
    >
      <div className="h-2 bg-primary" />

      <div className="flex flex-1 flex-col p-7 md:p-9">
        <div className="flex items-center justify-between">
          <span className="label-mono text-muted-foreground">
            PDF · {locale === 'pt-BR' ? 'PT' : 'EN'}
          </span>
          <span className="size-2 rotate-45 bg-primary" />
        </div>

        <p className="mt-8 font-display text-3xl font-medium leading-[0.95] tracking-[-0.04em] text-foreground md:text-4xl">
          Everton Otavio
          <br />
          Afonso
        </p>
        <p className="mt-2 text-sm text-accent-text">{t('resume.previewRole')}</p>

        <div className="mt-8 flex flex-col gap-6 md:mt-10">
          {sections.map((label, index) => (
            <div key={label}>
              <p className="label-mono text-foreground/70">{label}</p>
              <div className="mt-3 flex flex-col gap-2">
                {(LINE_WIDTHS[index] ?? LINE_WIDTHS[0]).map((width, line) => (
                  <span
                    key={line}
                    className="block h-1.5 rounded-full bg-border"
                    style={{ width }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
