import { STATUSES } from '../utils/constants'

function StatsBar({ stats }) {
  if (!stats || stats.total === 0) return null

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <div className="stat-number">{stats.total}</div>
        <div className="stat-label">Total</div>
      </div>
      {STATUSES.map((s) => (
        <div className="stat-card" key={s.value}>
          <div className="stat-number" style={{ WebkitTextFillColor: s.color, color: s.color }}>
            {stats.byStatus[s.value] ?? 0}
          </div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
      <div className="stat-card">
        <div className="stat-number">{stats.avgRating.toFixed(1)}</div>
        <div className="stat-label">Rating Prom.</div>
      </div>
    </div>
  )
}

export default StatsBar
