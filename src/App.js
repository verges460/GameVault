import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useGames } from './hooks/useGames'
import Navbar from './components/Navbar'
import GameGrid from './components/GameGrid'
import GameForm from './components/GameForm'
import GameDetail from './components/GameDetail'
import GlobalToast from './components/GlobalToast'
import './styles/custom.css'

function App() {
  const {
    games,
    apiLoading,
    apiError,
    toast,
    addGame,
    updateGame,
    deleteGame,
    getGame,
    stats,
  } = useGames()

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar />
        <main className="main-content">
          <div className="container">
            <Routes>
              <Route
                path="/"
                element={
                  <GameGrid
                    games={games}
                    loading={false}
                    apiLoading={apiLoading}
                    apiError={apiError}
                    stats={stats}
                  />
                }
              />
              <Route
                path="/add"
                element={
                  <GameForm
                    games={games}
                    addGame={addGame}
                    updateGame={updateGame}
                    getGame={getGame}
                  />
                }
              />
              <Route
                path="/edit/:id"
                element={
                  <GameForm
                    games={games}
                    addGame={addGame}
                    updateGame={updateGame}
                    getGame={getGame}
                  />
                }
              />
              <Route
                path="/game/:id"
                element={
                  <GameDetail
                    getGame={getGame}
                    deleteGame={deleteGame}
                  />
                }
              />
            </Routes>
          </div>
        </main>
        <footer
          style={{
            textAlign: 'center',
            padding: '1.5rem',
            color: 'var(--text-muted)',
            fontSize: '0.8rem',
            borderTop: '1px solid var(--border-color)',
          }}
        >
          GameVault &copy; {new Date().getFullYear()} &mdash; Tu biblioteca personal de videojuegos
        </footer>
        <GlobalToast toast={toast} />
      </div>
    </BrowserRouter>
  )
}

export default App
