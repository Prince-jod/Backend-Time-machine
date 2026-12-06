import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { sumLevelCounts } from '../../utils/charts'

const LEVEL_COLORS = {
  FATAL: '#f87171', CRITICAL: '#f87171', ERROR: '#fb923c',
  WARN: '#fbbf24', WARNING: '#fbbf24', INFO: '#4aa3ff', DEBUG: '#a78bfa',
}

export default function LevelChart({ investigations }) {
  const data = sumLevelCounts(investigations)

  return (
    <div className="card p-5">
      <h2 className="text-sm font-semibold">Log levels</h2>
      <p className="mt-0.5 text-xs text-dim">Lines per level across all your investigations</p>

      {data.length === 0 ? (
        <p className="py-16 text-center text-sm text-dim">No log data yet.</p>
      ) : (
        <div className="mt-4 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="level" tickLine={false} axisLine={false} tick={{ fill: '#9096aa', fontSize: 12 }} />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fill: '#9096aa', fontSize: 12 }} />
              <Tooltip
                cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                contentStyle={{ background: '#181b24', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 8, color: '#e8eaf1', fontSize: 12 }}
                itemStyle={{ color: '#e8eaf1' }}
              />
              <Bar dataKey="count" name="Lines" radius={[5, 5, 0, 0]} maxBarSize={44} fill="#7c7cff"
                shape={(props) => {
                  const { x, y, width, height, payload } = props
                  return <rect x={x} y={y} width={width} height={height} rx={5} fill={LEVEL_COLORS[payload.level] || '#7c7cff'} />
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
