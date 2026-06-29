import { useState, useEffect, useCallback, useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { sanitizeGame } from '../utils/sanitizers'
import { fetchFreeGames } from '../services/gameApi'

let idCounter = Date.now()
function genId() {
  return `gv_${++idCounter}`
}

export function useGames() {
  const [games, setGames] = useLocalStorage([])
  const [apiLoading, setApiLoading] = useState(false)
  const [apiError, setApiError] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }, [])

  useEffect(() => {
    if (games.length > 0) return
    let cancelled = false
    setApiLoading(true)
    setApiError(null)

    fetchFreeGames()
      .then((apiGames) => {
        if (cancelled) return
        const enriched = apiGames.map((g) => ({
          ...g,
          id: genId(),
          addedAt: new Date().toISOString(),
        }))
        setGames(enriched)
        showToast(`Importados ${enriched.length} juegos desde FreeToGame`, 'info')
      })
      .catch((err) => {
        if (cancelled) return
        setApiError(err.message || 'Error al conectar con FreeToGame')
      })
      .finally(() => {
        if (!cancelled) setApiLoading(false)
      })

    return () => { cancelled = true }
  }, [games.length, setGames, showToast])

  const addGame = useCallback((formData) => {
    const sanitized = sanitizeGame(formData)
    const game = {
      ...sanitized,
      id: genId(),
      addedAt: new Date().toISOString(),
      apiId: null,
    }
    setGames((prev) => [game, ...prev])
    showToast(`"${game.title}" añadido correctamente`)
    return game
  }, [setGames, showToast])

  const updateGame = useCallback((id, formData) => {
    const sanitized = sanitizeGame(formData)
    let updatedTitle = ''
    setGames((prev) => {
      const next = prev.map((g) => {
        if (g.id === id) {
          updatedTitle = sanitized.title
          return { ...g, ...sanitized }
        }
        return g
      })
      return next
    })
    showToast(`"${updatedTitle}" actualizado correctamente`)
  }, [setGames, showToast])

  const deleteGame = useCallback((id) => {
    let deletedTitle = ''
    setGames((prev) => {
      const target = prev.find((g) => g.id === id)
      deletedTitle = target?.title || ''
      return prev.filter((g) => g.id !== id)
    })
    showToast(`"${deletedTitle}" eliminado`, 'danger')
  }, [setGames, showToast])

  const getGame = useCallback((id) => {
    return games.find((g) => g.id === id) || null
  }, [games])

  const stats = useMemo(() => {
    const total = games.length
    const byStatus = { pending: 0, playing: 0, completed: 0, abandoned: 0 }
    let avgRating = 0
    games.forEach((g) => {
      if (byStatus[g.status] !== undefined) byStatus[g.status]++
      avgRating += g.rating
    })
    avgRating = total > 0 ? (avgRating / total) : 0
    return { total, byStatus, avgRating }
  }, [games])

  return {
    games,
    apiLoading,
    apiError,
    toast,
    addGame,
    updateGame,
    deleteGame,
    getGame,
    stats,
  }
}
