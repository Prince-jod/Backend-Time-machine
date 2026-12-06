import { SEVERITY_COLORS } from '../../utils/format'

export default function SeverityBadge({ severity }) {
  const key = String(severity || '').toUpperCase()
  const color = SEVERITY_COLORS[key] || '#9096aa'
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize"
      style={{ color, borderColor: `${color}40`, background: `${color}14` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {key ? key.toLowerCase() : 'unknown'}
    </span>
  )
}
