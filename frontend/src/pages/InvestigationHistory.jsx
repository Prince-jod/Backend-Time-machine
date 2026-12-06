import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, FileSearch, Search } from 'lucide-react'
import useAsync from '../hooks/useAsync'
import { getInvestigations } from '../services/investigationService'
import PageHeader from '../components/common/PageHeader'
import SeverityBadge from '../components/common/SeverityBadge'
import EmptyState from '../components/common/EmptyState'
import ErrorState from '../components/common/ErrorState'
import { SEVERITIES, formatBytes, formatDateTime } from '../utils/format'

const PAGE_SIZE = 10

export default function InvestigationHistory() {
  const { data, loading, error, reload } = useAsync(getInvestigations)
  const [search, setSearch] = useState('')
  const [severity, setSeverity] = useState('ALL')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return (data || []).filter((inv) => {
      const matchesName = !q || inv.fileName.toLowerCase().includes(q)
      const matchesSeverity = severity === 'ALL' || inv.summary?.severity === severity
      return matchesName && matchesSeverity
    })
  }, [data, search, severity])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const rows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const hasData = (data || []).length > 0

  return (
    <>
      <PageHeader
        title="Investigation history"
        description="Every log file you have analyzed, newest first."
        actions={<Link to="/analyze" className="btn btn-primary btn-sm">New analysis</Link>}
      />

      <div className="card overflow-hidden">
        {hasData && (
          <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row">
            <div className="relative flex-1">
              <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
              <input
                className="input pl-9"
                placeholder="Search by file name"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                aria-label="Search investigations"
              />
            </div>
            <select
              className="input sm:w-44"
              value={severity}
              onChange={(e) => { setSeverity(e.target.value); setPage(1) }}
              aria-label="Filter by severity"
            >
              <option value="ALL">All severities</option>
              {SEVERITIES.map((s) => <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>)}
            </select>
          </div>
        )}

        {loading ? (
          <div className="space-y-3 p-4">{[0, 1, 2, 3, 4].map((i) => <div key={i} className="skeleton h-14" />)}</div>
        ) : error ? (
          <ErrorState title="Could not load history" message={error} onRetry={reload} />
        ) : !hasData ? (
          <EmptyState
            icon={FileSearch}
            title="No investigations yet"
            description="Analyze a log file and it will be saved here."
            action={<Link to="/analyze" className="btn btn-primary btn-sm">Analyze a log file</Link>}
          />
        ) : filtered.length === 0 ? (
          <EmptyState icon={Search} title="No matches" description="Try a different file name or severity filter." />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="text-xs text-dim">
                  <tr className="border-b border-line">
                    <th className="px-4 py-3 font-medium">File</th>
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="px-4 py-3 font-medium">Size</th>
                    <th className="px-4 py-3 font-medium">Lines</th>
                    <th className="px-4 py-3 font-medium">Severity</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rows.map((inv) => (
                    <tr key={inv._id} className="transition-colors hover:bg-white/[0.03]">
                      <td className="max-w-[16rem] truncate px-4 py-3.5 font-medium">{inv.fileName}</td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-dim">{formatDateTime(inv.createdAt)}</td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-dim">{formatBytes(inv.fileSize)}</td>
                      <td className="px-4 py-3.5 tabular-nums text-dim">{inv.summary?.totalLines ?? '-'}</td>
                      <td className="px-4 py-3.5"><SeverityBadge severity={inv.summary?.severity} /></td>
                      <td className="px-4 py-3.5 text-right">
                        <Link to={`/investigations/${inv._id}`} className="btn btn-secondary btn-sm">View details</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-line px-4 py-3 text-sm text-dim">
                <span>Page {currentPage} of {totalPages} · {filtered.length} results</span>
                <div className="flex gap-2">
                  <button className="btn btn-secondary btn-sm" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} aria-label="Previous page"><ChevronLeft size={15} /></button>
                  <button className="btn btn-secondary btn-sm" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)} aria-label="Next page"><ChevronRight size={15} /></button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}
