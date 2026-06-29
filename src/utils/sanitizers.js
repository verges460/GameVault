export function sanitizeString(str) {
  if (typeof str !== 'string') return ''
  return str.trim().replace(/[<>]/g, '').slice(0, 1000)
}

export function sanitizeUrl(str) {
  if (typeof str !== 'string') return ''
  const trimmed = str.trim()
  if (!trimmed) return ''
  try {
    const url = new URL(trimmed)
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      return url.href
    }
  } catch {}
  return ''
}

export function sanitizeGame(form) {
  return {
    title: sanitizeString(form.title),
    platform: sanitizeString(form.platform),
    genre: sanitizeString(form.genre),
    status: sanitizeString(form.status),
    rating: Math.min(5, Math.max(1, Math.round(Number(form.rating) || 3))),
    cover: sanitizeUrl(form.cover),
    notes: sanitizeString(form.notes),
  }
}
