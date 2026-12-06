export default function StatCard({ label, value, icon: Icon, color = '#7c7cff', loading }) {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-dim">{label}</span>
        {Icon && (
          <span className="flex h-7 w-7 items-center justify-center rounded-md" style={{ background: `${color}1f`, color }}>
            <Icon size={15} />
          </span>
        )}
      </div>
      {loading ? (
        <div className="skeleton mt-3 h-8 w-16" />
      ) : (
        <p className="mt-2 text-3xl font-semibold tabular-nums tracking-tight">{value ?? '-'}</p>
      )}
    </div>
  )
}
