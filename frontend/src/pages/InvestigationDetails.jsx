import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ChevronDown, Lightbulb, Sparkles, Wrench } from 'lucide-react'
import useAsync from '../hooks/useAsync'
import { getInvestigation } from '../services/investigationService'
import SeverityBadge from '../components/common/SeverityBadge'
import ErrorState from '../components/common/ErrorState'
import { formatBytes, formatDateTime, toCounts } from '../utils/format'

const CONFIDENCE = {
  LOW: { segments: 1, color: '#fbbf24' },
  MEDIUM: { segments: 2, color: '#4aa3ff' },
  HIGH: { segments: 3, color: '#34d399' },
}

function Section({ title, icon: Icon, children }) {
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold">
        {Icon && <Icon size={16} className="text-brand" />}
        {title}
      </h2>
      {children}
    </section>
  )
}

function Fact({ label, value }) {
  return (
    <div>
      <dt className="text-xs text-dim">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium tabular-nums">{value}</dd>
    </div>
  )
}

function ErrorGroup({ group }) {
  const [open, setOpen] = useState(false)
  const occurrences = group.occurrences || []
  return (
    <li className="rounded-lg border border-line">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-3 px-4 py-3 text-left" aria-expanded={open}>
        <span className="rounded-md bg-sev-critical/15 px-2 py-0.5 text-xs font-medium tabular-nums text-sev-critical">{group.count}x</span>
        <span className="min-w-0 flex-1 truncate font-mono text-[0.8rem] text-dim">{occurrences[0]?.originalMessage || group.pattern}</span>
        <ChevronDown size={16} className={`shrink-0 text-faint transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="border-t border-line px-4 py-3">
          <p className="mb-2 text-xs text-dim">Pattern</p>
          <p className="mb-4 break-words font-mono text-[0.8rem]">{group.pattern}</p>
          <p className="mb-2 text-xs text-dim">Occurrences (first {Math.min(occurrences.length, 10)} of {occurrences.length})</p>
          <ul className="space-y-1.5">
            {occurrences.slice(0, 10).map((o, i) => (
              <li key={i} className="flex gap-3 font-mono text-[0.78rem]">
                <span className="shrink-0 text-faint">line {o.lineNumber}</span>
                <span className="break-words text-dim">{o.timestamp ? `${o.timestamp} ` : ''}{o.originalMessage}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  )
}

export default function InvestigationDetails() {
  const { id } = useParams()
  const { data: inv, loading, error, reload } = useAsync(() => getInvestigation(id))

  const back = (
    <Link to="/investigations" className="mb-5 inline-flex items-center gap-1.5 text-sm text-dim hover:text-fg">
      <ArrowLeft size={15} /> Back to history
    </Link>
  )

  if (loading) {
    return (
      <>
        {back}
        <div className="space-y-4">
          <div className="skeleton h-10 w-72" />
          <div className="skeleton h-28" />
          <div className="skeleton h-56" />
          <div className="skeleton h-40" />
        </div>
      </>
    )
  }

  if (error) {
    return (
      <>
        {back}
        <div className="card"><ErrorState title="Could not load this investigation" message={error} onRetry={reload} /></div>
      </>
    )
  }

  const summary = inv.summary || {}
  const levels = Object.entries(toCounts(inv.levelCounts))
  const groups = inv.errorGroups || []
  const ai = inv.aiAnalysis
  const confidence = ai?.confidence ? CONFIDENCE[ai.confidence] : null

  return (
    <>
      {back}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-semibold tracking-tight">{inv.fileName}</h1>
          <p className="mt-1 text-sm text-dim">Analyzed {formatDateTime(inv.createdAt)}</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-dim">
          Overall severity <SeverityBadge severity={summary.severity} />
        </div>
      </div>

      <div className="space-y-4">
        <Section title="File and log summary">
          <dl className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            <Fact label="File size" value={formatBytes(inv.fileSize)} />
            <Fact label="Total lines" value={summary.totalLines ?? '-'} />
            <Fact label="Parsed lines" value={summary.parsedLines ?? '-'} />
            <Fact label="Unparsed lines" value={summary.unparsedLines ?? '-'} />
          </dl>
          {levels.length > 0 && (
            <div className="mt-6 border-t border-line pt-5">
              <p className="mb-3 text-xs text-dim">Lines by log level</p>
              <div className="flex flex-wrap gap-2">
                {levels.map(([level, count]) => (
                  <span key={level} className="rounded-lg border border-line-strong bg-raised px-3 py-1.5 text-sm">
                    <span className="font-mono text-xs text-dim">{level}</span> <span className="ml-1 font-medium tabular-nums">{count}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </Section>

        {ai ? (
          <>
            <Section title="Probable root cause" icon={Sparkles}>
              <p className="text-lg font-medium leading-snug">{ai.probableRootCause}</p>
              {confidence && (
                <div className="mt-4 flex items-center gap-3 text-sm">
                  <span className="text-dim">Confidence</span>
                  <div className="flex gap-1" aria-hidden="true">
                    {[1, 2, 3].map((n) => (
                      <span key={n} className="h-1.5 w-8 rounded-full" style={{ background: n <= confidence.segments ? confidence.color : 'rgba(255,255,255,0.1)' }} />
                    ))}
                  </div>
                  <span className="font-medium capitalize" style={{ color: confidence.color }}>{ai.confidence.toLowerCase()}</span>
                </div>
              )}
              {ai.reasoning && (
                <div className="mt-5 border-t border-line pt-5">
                  <h3 className="mb-1.5 text-sm font-medium">Reasoning</h3>
                  <p className="max-w-3xl text-sm leading-relaxed text-dim">{ai.reasoning}</p>
                </div>
              )}
            </Section>

            {ai.evidence?.length > 0 && (
              <Section title="Evidence from the log">
                <ul className="space-y-2.5">
                  {ai.evidence.map((item, i) => (
                    <li key={i} className="flex gap-4 text-sm">
                      <span className="w-20 shrink-0 font-mono text-xs leading-6 text-brand">line {item.lineNumber}</span>
                      <span className="text-dim">{item.observation}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {ai.suggestedFixes?.length > 0 && (
              <Section title="Suggested fixes" icon={Wrench}>
                <ol className="list-decimal space-y-2.5 pl-5 text-sm marker:text-faint">
                  {ai.suggestedFixes.map((fix, i) => <li key={i} className="pl-1 text-dim"><span className="text-fg">{fix}</span></li>)}
                </ol>
              </Section>
            )}

            {ai.alternativeCauses?.length > 0 && (
              <Section title="Alternative causes" icon={Lightbulb}>
                <ul className="list-disc space-y-2 pl-5 text-sm text-dim marker:text-faint">
                  {ai.alternativeCauses.map((c, i) => <li key={i} className="pl-1">{c}</li>)}
                </ul>
              </Section>
            )}
          </>
        ) : (
          <Section title="AI analysis" icon={Sparkles}>
            <p className="text-sm text-dim">No AI analysis was saved for this investigation.</p>
          </Section>
        )}

        <Section title={`Error groups (${groups.length})`}>
          {groups.length === 0 ? (
            <p className="text-sm text-dim">No ERROR, FATAL or CRITICAL lines were found in this log.</p>
          ) : (
            <ul className="space-y-2">{groups.map((g, i) => <ErrorGroup key={i} group={g} />)}</ul>
          )}
        </Section>
      </div>
    </>
  )
}
