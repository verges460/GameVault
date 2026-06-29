import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FaSave, FaTimes } from 'react-icons/fa'
import { validateGame, hasErrors } from '../utils/validators'
import { EMPTY_GAME, PLATFORMS, GENRES, STATUSES } from '../utils/constants'

function GameForm({ games, addGame, updateGame, getGame }) {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditing = Boolean(id)

  const [form, setForm] = useState({ ...EMPTY_GAME })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (isEditing) {
      const existing = getGame(id)
      if (existing) {
        setForm({
          title: existing.title,
          platform: existing.platform,
          genre: existing.genre,
          status: existing.status,
          rating: existing.rating,
          cover: existing.cover || '',
          notes: existing.notes || '',
        })
      } else {
        navigate('/', { replace: true })
      }
    }
  }, [id, isEditing, getGame, navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[name]
        return copy
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validation = validateGame(form, games, isEditing ? id : null)
    setErrors(validation)
    if (hasErrors(validation)) return

    setSubmitting(true)
    if (isEditing) {
      updateGame(id, form)
    } else {
      addGame(form)
    }
    navigate('/', { replace: true })
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8 col-xl-6">
        <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.3rem', marginBottom: '1.5rem' }}>
          {isEditing ? 'Editar juego' : 'Añadir nuevo juego'}
        </h2>

        <form onSubmit={handleSubmit} className="form-gamevault" noValidate>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label">Título del juego *</label>
              <input
                type="text"
                name="title"
                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                placeholder="Ej: The Legend of Zelda"
                value={form.title}
                onChange={handleChange}
                maxLength={100}
              />
              {errors.title && <div className="invalid-feedback">{errors.title}</div>}
            </div>

            <div className="col-md-4">
              <label className="form-label">Plataforma *</label>
              <select
                name="platform"
                className={`form-select ${errors.platform ? 'is-invalid' : ''}`}
                value={form.platform}
                onChange={handleChange}
              >
                {PLATFORMS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
              {errors.platform && <div className="invalid-feedback">{errors.platform}</div>}
            </div>

            <div className="col-md-4">
              <label className="form-label">Género *</label>
              <select
                name="genre"
                className={`form-select ${errors.genre ? 'is-invalid' : ''}`}
                value={form.genre}
                onChange={handleChange}
              >
                {GENRES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              {errors.genre && <div className="invalid-feedback">{errors.genre}</div>}
            </div>

            <div className="col-md-4">
              <label className="form-label">Estado *</label>
              <select
                name="status"
                className={`form-select ${errors.status ? 'is-invalid' : ''}`}
                value={form.status}
                onChange={handleChange}
              >
                {STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              {errors.status && <div className="invalid-feedback">{errors.status}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Calificación (1-5) *</label>
              <div className="d-flex align-items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className="btn btn-sm p-1"
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: star <= form.rating ? '#f59e0b' : 'rgba(255,255,255,0.15)',
                      fontSize: '1.5rem',
                      cursor: 'pointer',
                      transition: 'transform 0.15s ease',
                    }}
                    onClick={() => setForm((prev) => ({ ...prev, rating: star }))}
                    onMouseEnter={(e) => { e.target.style.transform = 'scale(1.2)' }}
                    onMouseLeave={(e) => { e.target.style.transform = 'scale(1)' }}
                  >
                    &#9733;
                  </button>
                ))}
              </div>
              {errors.rating && <div className="invalid-feedback d-block">{errors.rating}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">URL de portada</label>
              <input
                type="url"
                name="cover"
                className={`form-control ${errors.cover ? 'is-invalid' : ''}`}
                placeholder="https://ejemplo.com/portada.jpg"
                value={form.cover}
                onChange={handleChange}
              />
              {errors.cover && <div className="invalid-feedback">{errors.cover}</div>}
            </div>

            <div className="col-12">
              <label className="form-label">Notas personales</label>
              <textarea
                name="notes"
                className={`form-control ${errors.notes ? 'is-invalid' : ''}`}
                placeholder="Tus notas sobre el juego..."
                value={form.notes}
                onChange={handleChange}
                maxLength={500}
                rows={3}
              />
              {errors.notes && <div className="invalid-feedback">{errors.notes}</div>}
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-accent d-flex align-items-center gap-2" disabled={submitting}>
              <FaSave size={14} /> {isEditing ? 'Guardar cambios' : 'Añadir juego'}
            </button>
            <button type="button" className="btn btn-glass d-flex align-items-center gap-2" onClick={() => navigate(-1)}>
              <FaTimes size={14} /> Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default GameForm
