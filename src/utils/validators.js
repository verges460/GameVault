import { MAX_TITLE_LENGTH, MAX_NOTES_LENGTH, MAX_COVER_URL_LENGTH } from './constants'

function isUrl(str) {
  if (!str) return true
  try {
    const url = new URL(str)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export function validateGame(form, existingGames, currentId) {
  const errors = {}

  const title = form.title?.trim()
  if (!title) {
    errors.title = 'El título es obligatorio.'
  } else if (title.length > MAX_TITLE_LENGTH) {
    errors.title = `Máximo ${MAX_TITLE_LENGTH} caracteres.`
  } else {
    const duplicate = existingGames.find(
      (g) =>
        g.title.toLowerCase() === title.toLowerCase() &&
        g.platform === form.platform &&
        g.id !== currentId
    )
    if (duplicate) {
      errors.title = `"${title}" ya existe en ${form.platform}.`
    }
  }

  if (!form.platform) {
    errors.platform = 'Selecciona una plataforma.'
  }

  if (!form.genre) {
    errors.genre = 'Selecciona un género.'
  }

  if (!form.status) {
    errors.status = 'Selecciona un estado.'
  }

  const rating = Number(form.rating)
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.rating = 'La calificación debe ser 1-5.'
  }

  if (form.cover && form.cover.length > MAX_COVER_URL_LENGTH) {
    errors.cover = `La URL es muy larga (máx ${MAX_COVER_URL_LENGTH}).`
  } else if (form.cover && !isUrl(form.cover)) {
    errors.cover = 'Ingresa una URL válida (http/https).'
  }

  if (form.notes && form.notes.length > MAX_NOTES_LENGTH) {
    errors.notes = `Máximo ${MAX_NOTES_LENGTH} caracteres.`
  }

  return errors
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0
}
