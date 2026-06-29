import { FaGamepad } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function EmptyState({ title = 'No hay juegos aún', message = 'Comienza añadiendo tu primer videojuego a la biblioteca.' }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <FaGamepad />
      </div>
      <h3>{title}</h3>
      <p>{message}</p>
      <Link to="/add" className="btn btn-accent">
        Añadir juego
      </Link>
    </div>
  )
}

export default EmptyState
