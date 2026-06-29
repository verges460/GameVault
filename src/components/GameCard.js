import { useNavigate } from 'react-router-dom'
import { FaStar, FaRegStar, FaClock, FaPlay, FaCheckDouble, FaTimesCircle } from 'react-icons/fa'
import { STATUS_MAP } from '../utils/constants'

const ICON_MAP = {
  FaClock: FaClock,
  FaPlay: FaPlay,
  FaCheckDouble: FaCheckDouble,
  FaTimesCircle: FaTimesCircle,
}

function GameCard({ game, index = 0 }) {
  const navigate = useNavigate()
  const statusInfo = STATUS_MAP[game.status] || STATUS_MAP.pending
  const StatusIcon = ICON_MAP[statusInfo.icon] || FaClock

  const initials = game.title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  return (
    <div
      className="game-card-wrapper"
      style={{ animationDelay: `${index * 0.05}s` }}
      onClick={() => navigate(`/game/${game.id}`)}
    >
      <div className="game-card">
        {game.cover ? (
          <img src={game.cover} className="card-img-top" alt={game.title} loading="lazy" />
        ) : (
          <div className="img-placeholder">{initials}</div>
        )}
        <div className="card-body">
          <h5 className="card-title">{game.title}</h5>
          <p className="card-text">
            {game.platform} &middot; {game.genre}
          </p>
          <div className="mt-auto d-flex align-items-center gap-2 flex-wrap">
            <span className={`status-badge status-badge-${game.status}`}>
              <StatusIcon size={11} />
              {statusInfo.label}
            </span>
          </div>
        </div>
        <div className="card-footer">
          <div className="star-rating">
            {[1, 2, 3, 4, 5].map((s) => (
              <span key={s} className={`star ${s <= game.rating ? 'star-filled' : 'star-empty'}`}>
                {s <= game.rating ? <FaStar size={14} /> : <FaRegStar size={14} />}
              </span>
            ))}
          </div>
          <small style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>
            {new Date(game.addedAt).toLocaleDateString()}
          </small>
        </div>
      </div>
    </div>
  )
}

export default GameCard
