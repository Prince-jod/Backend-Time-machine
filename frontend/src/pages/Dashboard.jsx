import { Link } from 'react-router-dom'
import { AlertOctagon, AlertTriangle, Bug, FileSearch, History, Info, Puzzle, ShieldAlert, UploadCloud } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import useAsync from '../hooks/useAsync'
import { getDashboardStats } from '../services/dashboardService'
import { getInvestigations } from '../services/investigationService'
import PageHeader from '../components/common/PageHeader'
import ErrorState from '../components/common/ErrorState'
import EmptyState from '../components/common/EmptyState'
import StatCard from '../components/dashboard/StatCard'
import SeverityChart from '../components/dashboard/SeverityChart'
import LevelChart from '../components/dashboard/LevelChart'
import RecentInvestigations from '../components/dashboard/RecentInvestigations'
import { SEVERITY_COLORS } from '../utils/format'

const today = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

const quickActions = [
  { title: 'Analyze new logs', text: 'Upload a .log or .txt file and get a root cause.', to: '/analyze', icon: UploadCloud },
  { title: 'Investigation history', text: 'Search and review every past investigation.', to: '/investigations', icon: History },
  { title: 'VS Code extension', text: 'Catch issues while you write code. No login needed.', to: '/extension', icon: Puzzle },
]

export default function Dashboard() {
  const { user } = useAuth()
  const stats = useAsync(getDashboardStats)
  const recent = useAsync(getInvestigations)

  const data = stats.data
  const counts = data?.severityCounts || {}
  const isNewUser = !stats.loading && !stats.error && data?.totalInvestigations === 0

  return (
    <>
      <PageHeader
        title={`Welcome back, ${user?.name?.split(' ')[0] || 'there'}`}
        description={today}
        actions={<Link to="/analyze" className="btn btn-primary"><UploadCloud size={16} /> Analyze new logs</Link>}
      />

      {stats.error ? (
        <div className="card"><ErrorState title="Could not load your statistics" message={stats.error} onRetry={stats.reload} /></div>
      ) : (
        <>
          <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6" aria-label="Statistics">
            <StatCard label="Investigations" value={data?.totalInvestigations} icon={FileSearch} loading={stats.loading} />
            <StatCard label="Total errors" value={data?.totalErrors} icon={Bug} color="#f87171" loading={stats.loading} />
            <StatCard label="Low severity" value={counts.LOW} icon={Info} color={SEVERITY_COLORS.LOW} loading={stats.loading} />
            <StatCard label="Medium severity" value={counts.MEDIUM} icon={AlertTriangle} color={SEVERITY_COLORS.MEDIUM} loading={stats.loading} />
            <StatCard label="High severity" value={counts.HIGH} icon={ShieldAlert} color={SEVERITY_COLORS.HIGH} loading={stats.loading} />
            <StatCard label="Critical severity" value={counts.CRITICAL} icon={AlertOctagon} color={SEVERITY_COLORS.CRITICAL} loading={stats.loading} />
          </section>

          {isNewUser ? (
            <div className="card mt-6">
              <EmptyState
                icon={FileSearch}
                title="Your dashboard is ready"
                description="Charts and statistics appear after your first investigation. Upload a server log to get started."
                action={<Link to="/analyze" className="btn btn-primary">Analyze your first log</Link>}
              />
            </div>
          ) : (
            <section className="mt-6 grid gap-4 lg:grid-cols-2" aria-label="Charts">
              {stats.loading ? (
                <>
                  <div className="skeleton h-72" />
                  <div className="skeleton h-72" />
                </>
              ) : (
                <>
                  <SeverityChart severityCounts={counts} />
                  <LevelChart investigations={recent.data} />
                </>
              )}
            </section>
          )}
        </>
      )}

      <section className="mt-6">
        <RecentInvestigations investigations={recent.data} loading={recent.loading} error={recent.error} onRetry={recent.reload} />
      </section>

      <section className="mt-6 grid gap-3 md:grid-cols-3" aria-label="Quick actions">
        {quickActions.map(({ title, text, to, icon: Icon }) => (
          <Link key={to} to={to} className="card group p-5 transition-colors hover:border-line-strong hover:bg-raised">
            <Icon size={18} className="text-brand" />
            <h3 className="mt-3 text-sm font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-dim">{text}</p>
          </Link>
        ))}
      </section>
    </>
  )
}
