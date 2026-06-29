import { useState, useCallback } from 'react'
import { loadGames, saveGames } from '../services/storageService'

export function useLocalStorage(initialValue) {
  const [stored, setStored] = useState(() => {
    const saved = loadGames()
    return saved ?? initialValue
  })

  const setValue = useCallback((value) => {
    setStored((prev) => {
      const next = typeof value === 'function' ? value(prev) : value
      saveGames(next)
      return next
    })
  }, [])

  return [stored, setValue]
}
