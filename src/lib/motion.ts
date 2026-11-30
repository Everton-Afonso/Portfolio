/**
 * Non-uniform stagger: gaps shrink as the group goes on (ease-out applied to
 * the delays), so a group reads as one wave instead of a metronome.
 */
export function staggerDelay(index: number, count: number, total = 240, start = 0): number {
  if (count <= 1) return start
  const t = Math.min(index, count - 1) / (count - 1)

  return Math.round(start + total * (1 - (1 - t) * (1 - t)))
}
