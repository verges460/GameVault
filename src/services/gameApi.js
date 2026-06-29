import axios from 'axios'

const API_BASE = 'https://www.freetogame.com/api'

export async function fetchFreeGames() {
  const { data } = await axios.get(`${API_BASE}/games`, { timeout: 10000 })
  if (!Array.isArray(data)) throw new Error('Formato de respuesta inválido')
  return data.map(normalizeGame)
}

function normalizeGame(apiGame) {
  return {
    title: apiGame.title || 'Sin título',
    platform: mapPlatform(apiGame.platform),
    genre: mapGenre(apiGame.genre),
    status: 'pending',
    rating: clampRating(apiGame.rating),
    cover: apiGame.thumbnail || '',
    notes: `Importado desde FreeToGame. ${apiGame.short_description || ''}`,
    apiId: apiGame.id,
  }
}

function mapPlatform(platform) {
  if (!platform) return 'PC'
  const p = platform.toLowerCase()
  if (p.includes('pc')) return 'PC'
  if (p.includes('playstation') || p.includes('ps')) return 'PlayStation'
  if (p.includes('xbox')) return 'Xbox'
  if (p.includes('nintendo')) return 'Nintendo'
  if (p.includes('mobile') || p.includes('ios') || p.includes('android')) return 'Mobile'
  return 'Other'
}

function mapGenre(genre) {
  const VALID = ['Action', 'Adventure', 'RPG', 'Strategy', 'Shooter', 'Sports', 'Simulation', 'Horror', 'Fighting', 'Puzzle', 'Racing', 'Platformer', 'Other']
  if (!genre) return 'Other'
  const match = VALID.find((v) => v.toLowerCase() === genre.toLowerCase())
  if (match) return match
  const partial = VALID.find((v) => genre.toLowerCase().includes(v.toLowerCase()))
  return partial || 'Other'
}

function clampRating(r) {
  const n = Math.round(Number(r))
  if (n < 1) return 3
  if (n > 5) return 5
  return n
}
