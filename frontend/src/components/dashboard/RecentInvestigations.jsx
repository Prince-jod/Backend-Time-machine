import { Link } from 'react-router-dom'
import { ChevronRight, FileText } from 'lucide-react'
import SeverityBadge from '../common/SeverityBadge'
import EmptyState from '../common/EmptyState'
import ErrorState from '../common/ErrorState'
import { formatBytes, formatDate } from '../../utils/format'

export default function RecentInvestigations({ investigations, loading, error, onRetry }) {
  const rows = (investigations || []).slice(0, 5)

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4">
        <h2 className="text-sm font-semibold">Recent investigations</h2>
        <Link to="/investigations" className="text-sm text-brand hover:underline">View all</Link>
      </div>

      {loading ? (
        <div className="space-y-3 px-5 pb-5">
          {[0, 1, 2].map((i) => <div key={i} className="skeleton h-11" />)}
        </div>
      ) : error ? (
        <ErrorState title="Could not load investigations" message={error} onRetry={onRetry} />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No investigations yet"
          description="Upload your first log file and the analysis will show up here."
          action={<Link to="/analyze" className="btn btn-primary btn-sm">Analyze a log file</Link>}
        />
      ) : (
        <ul className="divide-y divide-line border-t border-line">
          {rows.map((inv) => (
            <li key={inv._id}>
              <Link to={`/investigations/${inv._id}`} className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.03]">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{inv.fileName}</p>
                  <p className="text-xs text-dim">{formatDate(inv.createdAt)} · {formatBytes(inv.fileSize)}</p>
                </div>
                <SeverityBadge severity={inv.summary?.severity} />
                <ChevronRight size={16} className="hidden text-faint sm:block" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
