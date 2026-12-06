import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { SEVERITIES, SEVERITY_COLORS } from '../../utils/format'

const tooltipStyle = {
  background: '#181b24',
  border: '1px solid rgba(255,255,255,0.14)',
  borderRadius: 8,
  color: '#e8eaf1',
  fontSize: 12,
}

export default function SeverityChart({ severityCounts = {} }) {
  const data = SEVERITIES.map((key) => ({ name: key, value: severityCounts[key] || 0 }))
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="card p-5">
      <h2 className="text-sm font-semibold">Severity distribution</h2>
      <p className="mt-0.5 text-xs text-dim">Overall severity of each investigation</p>

      {total === 0 ? (
        <p className="py-16 text-center text-sm text-dim">No severity data yet.</p>
      ) : (
        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="relative h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.filter((d) => d.value > 0)} dataKey="value" nameKey="name" innerRadius={58} outerRadius={82} paddingAngle={3} stroke="none">
                  {data.filter((d) => d.value > 0).map((item) => (
                    <Cell key={item.name} fill={SEVERITY_COLORS[item.name]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#e8eaf1' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-semibold tabular-nums">{total}</span>
              <span className="text-xs text-dim">investigations</span>
            </div>
          </div>

          <ul className="space-y-2 text-sm">
            {data.map((item) => (
              <li key={item.name} className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: SEVERITY_COLORS[item.name] }} />
                <span className="w-16 capitalize text-dim">{item.name.toLowerCase()}</span>
                <span className="tabular-nums">{item.value}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
