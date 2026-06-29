export const PLATFORMS = [
  { value: 'PC', label: 'PC', icon: 'FaDesktop' },
  { value: 'PlayStation', label: 'PlayStation', icon: 'FaPlaystation' },
  { value: 'Xbox', label: 'Xbox', icon: 'FaXbox' },
  { value: 'Nintendo', label: 'Nintendo', icon: 'FaGamepad' },
  { value: 'Mobile', label: 'Mobile', icon: 'FaMobileAlt' },
  { value: 'Other', label: 'Otra', icon: 'FaGlobe' },
]

export const GENRES = [
  'Action', 'Adventure', 'RPG', 'Strategy', 'Shooter',
  'Sports', 'Simulation', 'Horror', 'Fighting', 'Puzzle',
  'Racing', 'Platformer', 'Other',
]

export const STATUSES = [
  { value: 'pending', label: 'Pendiente', icon: 'FaClock', color: '#6b7280' },
  { value: 'playing', label: 'Jugando', icon: 'FaPlay', color: '#10b981' },
  { value: 'completed', label: 'Completado', icon: 'FaCheckDouble', color: '#3b82f6' },
  { value: 'abandoned', label: 'Abandonado', icon: 'FaTimesCircle', color: '#ef4444' },
]

export const STATUS_MAP = STATUSES.reduce((acc, s) => {
  acc[s.value] = s
  return acc
}, {})

export const STORAGE_KEY = 'gamevault_games'

export const RATING_OPTIONS = [1, 2, 3, 4, 5]

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Más recientes' },
  { value: 'oldest', label: 'Más antiguos' },
  { value: 'az', label: 'A-Z' },
  { value: 'za', label: 'Z-A' },
  { value: 'rating_high', label: 'Mejor calificación' },
  { value: 'rating_low', label: 'Peor calificación' },
]

export const MAX_TITLE_LENGTH = 100
export const MAX_NOTES_LENGTH = 500
export const MAX_COVER_URL_LENGTH = 2000

export const EMPTY_GAME = {
  title: '',
  platform: 'PC',
  genre: 'Action',
  status: 'pending',
  rating: 3,
  cover: '',
  notes: '',
}
