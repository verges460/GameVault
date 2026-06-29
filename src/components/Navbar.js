import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FaGamepad, FaSearch } from 'react-icons/fa'

function Navbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (q) {
      navigate(`/?search=${encodeURIComponent(q)}`)
    } else {
      navigate('/')
    }
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-gamevault sticky-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <FaGamepad size={24} />
          GameVault
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{ color: 'var(--text-primary)', fontSize: '1.3rem' }}
        >
          <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }} />
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Biblioteca
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/add">
                + Añadir
              </NavLink>
            </li>
          </ul>

          <form className="search-form d-flex" onSubmit={handleSearch}>
            <FaSearch className="search-icon" size={14} />
            <input
              className="form-control"
              type="search"
              placeholder="Buscar juegos..."
              aria-label="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
