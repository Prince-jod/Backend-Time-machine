import { AlertCircle, CheckCircle2 } from 'lucide-react'

// type: error | success
export default function Alert({ type = 'error', children }) {
  const isError = type === 'error'
  const Icon = isError ? AlertCircle : CheckCircle2
  const color = isError ? 'text-sev-critical border-sev-critical/30 bg-sev-critical/10' : 'text-sev-low border-sev-low/30 bg-sev-low/10'
  return (
    <div role={isError ? 'alert' : 'status'} className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-sm ${color}`}>
      <Icon size={16} className="mt-0.5 shrink-0" />
      <div>{children}</div>
    </div>
  )
}
