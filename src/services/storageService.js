import { STORAGE_KEY } from '../utils/constants'

export function loadGames() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return null
    const parsed = JSON.parse(data)
    if (!Array.isArray(parsed)) return null
    return parsed
  } catch {
    return null
  }
}

export function saveGames(games) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(games))
    return true
  } catch {
    return false
  }
}

export function clearGames() {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch {
    return false
  }
}
