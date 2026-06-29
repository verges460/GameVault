import { useState, useMemo, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { FaPlus } from 'react-icons/fa'
import GameCard from './GameCard'
import StatsBar from './StatsBar'
import EmptyState from './EmptyState'
import LoadingSpinner from './LoadingSpinner'
import ErrorAlert from './ErrorAlert'
import { STATUSES, SORT_OPTIONS } from '../utils/constants'

function GameGrid({ games, loading, apiLoading, apiError, stats, onRetryApi }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || 'all')
  const [sortBy, setSortBy] = useState('newest')

  const searchQuery = searchParams.get('search') || ''

  useEffect(() => {
    const s = searchParams.get('status')
    if (s) setStatusFilter(s)
  }, [searchParams])

  const handleStatusChange = (value) => {
    setStatusFilter(value)
    const params = new URLSearchParams(searchParams)
    if (value && value !== 'all') {
      params.set('status', value)
    } else {
      params.delete('status')
    }
    setSearchParams(params, { replace: true })
  }

  const filtered = useMemo(() => {
    let result = [...games]

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.platform.toLowerCase().includes(q) ||
          g.genre.toLowerCase().includes(q)
      )
    }

    if (statusFilter !== 'all') {
      result = result.filter((g) => g.status === statusFilter)
    }

    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt))
        break
      case 'oldest':
        result.sort((a, b) => new Date(a.addedAt) - new Date(b.addedAt))
        break
      case 'az':
        result.sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'za':
        result.sort((a, b) => b.title.localeCompare(a.title))
        break
      case 'rating_high':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'rating_low':
        result.sort((a, b) => a.rating - b.rating)
        break
      default:
        break
    }

    return result
  }, [games, searchQuery, statusFilter, sortBy])

  if (apiLoading) {
    return (
      <>
        <StatsBar stats={stats} />
        <LoadingSpinner text="Conectando con FreeToGame..." />
      </>
    )
  }

  if (apiError && games.length === 0) {
    return (
      <>
        <StatsBar stats={stats} />
        <ErrorAlert message={apiError} onRetry={onRetryApi} />
      </>
    )
  }

  return (
    <>
      <StatsBar stats={stats} />

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.2rem', margin: 0 }}>
          {searchQuery
            ? `Resultados para "${searchQuery}"`
            : statusFilter !== 'all'
            ? STATUSES.find((s) => s.value === statusFilter)?.label || 'Filtrados'
            : 'Biblioteca'}
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginLeft: '0.5rem' }}>
            ({filtered.length})
          </span>
        </h2>
        <Link to="/add" className="btn btn-accent btn-sm d-flex align-items-center gap-1">
          <FaPlus size={12} /> Añadir juego
        </Link>
      </div>

      <div className="filters-bar">
        <span className="filter-label">Estado</span>
        <select
          className="form-select form-select-sm"
          value={statusFilter}
          onChange={(e) => handleStatusChange(e.target.value)}
          style={{ width: 'auto', minWidth: 130 }}
        >
          <option value="all">Todos</option>
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>

        <span className="filter-label" style={{ marginLeft: '0.5rem' }}>
          Ordenar
        </span>
        <select
          className="form-select form-select-sm"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{ width: 'auto', minWidth: 150 }}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={searchQuery || statusFilter !== 'all' ? 'Sin resultados' : 'No hay juegos aún'}
          message={
            searchQuery || statusFilter !== 'all'
              ? 'Intenta con otros filtros o búsqueda.'
              : 'Comienza añadiendo tu primer videojuego.'
          }
        />
      ) : (
        <div className="row g-3">
          {filtered.map((game, i) => (
            <div className="col-6 col-md-4 col-lg-3" key={game.id}>
              <GameCard game={game} index={i} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default GameGrid
