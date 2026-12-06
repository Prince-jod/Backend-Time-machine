import { toCounts } from './format'

// Adds up the log-level counts of every investigation in the list.
export function sumLevelCounts(investigations = []) {
  const totals = {}
  investigations.forEach((inv) => {
    Object.entries(toCounts(inv.levelCounts)).forEach(([level, count]) => {
      totals[level] = (totals[level] || 0) + Number(count || 0)
    })
  })
  return Object.entries(totals)
    .map(([level, count]) => ({ level, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6)
}
