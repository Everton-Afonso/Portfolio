import { useEffect, useMemo, useState } from 'react'

/**
 * Current wall-clock time in a given time zone, refreshed every 15 seconds.
 */
export function useLocalTime(locale: string, timeZone = 'America/Sao_Paulo'): string {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000)

    return () => window.clearInterval(id)
  }, [])

  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone,
      }),
    [locale, timeZone],
  )

  return formatter.format(now)
}
