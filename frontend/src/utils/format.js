export const SEVERITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']

export const SEVERITY_COLORS = {
  LOW: '#34d399',
  MEDIUM: '#fbbf24',
  HIGH: '#fb923c',
  CRITICAL: '#f87171',
}

export function formatBytes(bytes) {
  if (bytes === undefined || bytes === null || Number.isNaN(Number(bytes))) return '-'
  const n = Number(bytes)
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`
  return `${(n / (1024 * 1024)).toFixed(2)} MB`
}

export function formatDate(value) {
  if (!value) return '-'
  return new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
}

export function formatDateTime(value) {
  if (!value) return '-'
  return new Date(value).toLocaleString(undefined, {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}

// The backend stores levelCounts as a Map, so depending on serialization it may
// arrive as a plain object or as an array of [key, value]. This handles both.
export function toCounts(levelCounts) {
  if (!levelCounts) return {}
  if (Array.isArray(levelCounts)) return Object.fromEntries(levelCounts)
  if (levelCounts instanceof Map) return Object.fromEntries(levelCounts)
  return levelCounts
}
