import { SEVERITY_COLORS } from '../../utils/format'

// Static illustration for the landing page. All numbers here are sample data
// and the card says so. The real dashboard uses your backend data.
const stats = [
  { label: 'Investigations', value: '24' },
  { label: 'Errors found', value: '318' },
  { label: 'Critical', value: '3', color: SEVERITY_COLORS.CRITICAL },
  { label: 'High', value: '9', color: SEVERITY_COLORS.HIGH },
]

const recent = [
  { file: 'api-gateway.log', sev: 'CRITICAL' },
  { file: 'payments-service.log', sev: 'HIGH' },
  { file: 'worker-queue.txt', sev: 'MEDIUM' },
  { file: 'auth-service.log', sev: 'LOW' },
]

const bars = [
  { sev: 'LOW', v: 38 }, { sev: 'MEDIUM', v: 55 }, { sev: 'HIGH', v: 80 }, { sev: 'CRITICAL', v: 22 },
]

export default function HeroPreview() {
  return (
    <div className="relative">
      <div className="absolute -inset-x-10 -top-10 bottom-0 bg-[radial-gradient(50%_60%_at_50%_0%,rgba(124,124,255,0.22),transparent)]" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-panel shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 text-xs text-faint">Dashboard preview, sample data</span>
        </div>

        <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-lg border border-line bg-raised p-3">
                  <p className="text-xs text-dim">{s.label}</p>
                  <p className="mt-1 text-xl font-semibold tabular-nums" style={s.color ? { color: s.color } : undefined}>{s.value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-line bg-raised p-4">
              <p className="mb-3 text-xs text-dim">Severity distribution</p>
              <div className="flex h-28 items-end gap-3">
                {bars.map((b) => (
                  <div key={b.sev} className="flex flex-1 flex-col items-center gap-1.5">
                    <div className="w-full rounded-t-md" style={{ height: `${b.v}px`, background: SEVERITY_COLORS[b.sev] }} />
                    <span className="text-[0.65rem] capitalize text-faint">{b.sev.toLowerCase()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-line bg-raised">
              <p className="px-4 pt-3 text-xs text-dim">Recent investigations</p>
              <ul className="mt-2 divide-y divide-line">
                {recent.map((r) => (
                  <li key={r.file} className="flex items-center justify-between px-4 py-2.5 text-sm">
                    <span className="truncate">{r.file}</span>
                    <span className="flex items-center gap-1.5 text-xs capitalize" style={{ color: SEVERITY_COLORS[r.sev] }}>
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: SEVERITY_COLORS[r.sev] }} />{r.sev.toLowerCase()}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="reveal rounded-lg border border-brand/30 bg-brand/[0.07] p-4" style={{ animationDelay: '0.3s' }}>
            <p className="text-xs font-medium text-brand">AI analysis · api-gateway.log</p>
            <p className="mt-3 text-sm font-medium leading-snug">
              Database connection pool exhausted, causing repeated timeouts on checkout requests.
            </p>
            <div className="mt-4 space-y-2 font-mono text-[0.72rem] leading-relaxed">
              <p className="text-sev-medium">line 212 WARN  pool at 92% capacity</p>
              <p className="text-sev-critical">line 214 ERROR connection timeout</p>
              <p className="text-sev-critical">line 219 ERROR connection timeout</p>
            </div>
            <p className="mt-4 text-xs text-dim">Suggested fix</p>
            <p className="mt-1 text-sm">Raise the pool limit and release connections in the failure path.</p>
            <p className="mt-4 text-xs text-dim">Confidence: <span className="text-sev-low">high</span></p>
          </div>
        </div>
      </div>
    </div>
  )
}
