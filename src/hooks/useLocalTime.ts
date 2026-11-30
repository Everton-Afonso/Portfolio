import { useEffect, useMemo, useState } from 'react'

/**
 * Wall-clock time in a given IANA time zone, refreshed on the minute boundary
 * (not every second — nothing on screen needs seconds).
 */
export function useLocalTime(timeZone: string, locale: string): string {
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

  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let interval = 0
    const msToNextMinute = 60_000 - (Date.now() % 60_000)

    const timeout = window.setTimeout(() => {
      setNow(new Date())
      interval = window.setInterval(() => setNow(new Date()), 60_000)
    }, msToNextMinute)

    return () => {
      window.clearTimeout(timeout)
      window.clearInterval(interval)
    }
  }, [])

  return formatter.format(now)
}
