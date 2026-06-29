import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { FaArrowLeft, FaEdit, FaTrash, FaStar, FaRegStar, FaClock, FaPlay, FaCheckDouble, FaTimesCircle, FaGamepad } from 'react-icons/fa'
import { STATUS_MAP, PLATFORMS } from '../utils/constants'
import ConfirmModal from './ConfirmModal'

const ICON_MAP = {
  FaClock: FaClock,
  FaPlay: FaPlay,
  FaCheckDouble: FaCheckDouble,
  FaTimesCircle: FaTimesCircle,
}

function GameDetail({ getGame, deleteGame }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [showConfirm, setShowConfirm] = useState(false)

  const game = getGame(id)

  if (!game) {
    return (
      <div className="text-center py-5">
        <h3 style={{ fontFamily: "'Orbitron', sans-serif" }}>Juego no encontrado</h3>
        <p style={{ color: 'var(--text-secondary)' }}>El juego que buscas no existe o fue eliminado.</p>
        <button className="btn btn-accent" onClick={() => navigate('/')}>
          Volver a la biblioteca
        </button>
      </div>
    )
  }

  const statusInfo = STATUS_MAP[game.status] || STATUS_MAP.pending
  const StatusIcon = ICON_MAP[statusInfo.icon] || FaClock
  const platformInfo = PLATFORMS.find((p) => p.value === game.platform)

  const initials = game.title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  const handleDelete = () => {
    deleteGame(game.id)
    navigate('/', { replace: true })
  }

  return (
    <>
      <button className="btn-back" onClick={() => navigate(-1)}>
        <FaArrowLeft size={14} /> Volver
      </button>

      <div className="detail-hero">
        {game.cover ? (
          <div className="detail-hero-bg" style={{ backgroundImage: `url(${game.cover})` }} />
        ) : (
          <div
            className="detail-hero-bg"
            style={{ background: 'var(--accent-gradient)', opacity: 0.3 }}
          />
        )}
        <div className="detail-hero-overlay" />
        <div className="detail-hero-content">
          {game.cover ? (
            <img src={game.cover} alt={game.title} className="detail-cover" />
          ) : (
            <div className="detail-cover-placeholder">{initials}</div>
          )}
          <div className="detail-info">
            <h1>{game.title}</h1>
            <div className="detail-meta">
              <span className="detail-meta-item">
                <FaGamepad size={13} /> {platformInfo?.label || game.platform}
              </span>
              <span className="detail-meta-item">{game.genre}</span>
              <span className={`status-badge status-badge-${game.status}`}>
                <StatusIcon size={12} />
                {statusInfo.label}
              </span>
            </div>
            <div className="detail-meta">
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className={`star ${s <= game.rating ? 'star-filled' : 'star-empty'}`}>
                    {s <= game.rating ? <FaStar size={18} /> : <FaRegStar size={18} />}
                  </span>
                ))}
              </div>
              <span className="detail-meta-item">
                Añadido el {new Date(game.addedAt).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-8">
          <div className="detail-section">
            <h3>Notas</h3>
            <p style={{ color: 'var(--text-secondary)', margin: 0, whiteSpace: 'pre-wrap' }}>
              {game.notes || 'Sin notas.'}
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="detail-section">
            <h3>Acciones</h3>
            <div className="d-flex flex-column gap-2">
              <button className="btn btn-outline-accent d-flex align-items-center gap-2 w-100" onClick={() => navigate(`/edit/${game.id}`)}>
                <FaEdit size={14} /> Editar juego
              </button>
              <button className="btn btn-danger-glass d-flex align-items-center gap-2 w-100" onClick={() => setShowConfirm(true)}>
                <FaTrash size={14} /> Eliminar juego
              </button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        show={showConfirm}
        title="Eliminar juego"
        message={`¿Estás seguro de eliminar "${game.title}"? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  )
}

export default GameDetail
