import { useMemo, useSyncExternalStore } from 'react'

const MINUTE = 60_000

/** Re-checks the clock every 15 s; React only re-renders when the minute changes. */
function subscribe(onChange: () => void): () => void {
  const id = window.setInterval(onChange, 15_000)

  return () => window.clearInterval(id)
}

const getMinute = () => Math.floor(Date.now() / MINUTE)

// No clock while prerendering: the HTML and the hydration pass both show the
// placeholder, and the real time fills in right after.
const getServerMinute = () => null

/** Current wall-clock time in a given time zone. */
export function useLocalTime(locale: string, timeZone = 'America/Sao_Paulo'): string {
  const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute)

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

  return minute === null ? '--:--' : formatter.format(new Date(minute * MINUTE))
}
