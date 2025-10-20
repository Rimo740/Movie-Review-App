import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import MovieList from './components/MovieList'
import MovieDetail from './components/MovieDetail'
import AddMovie from './components/AddMovie'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function App() {
  const [view, setView] = useState({ name: 'home', payload: null }) // home | add | detail | about
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchMovies()
  }, [])

  async function fetchMovies() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${API_BASE}/api/movies`)
      if (!res.ok) throw new Error('Failed to fetch movies')
      const data = await res.json()
      setMovies(data)
    } catch (err) {
      setError(err.message || 'Error fetching movies')
    } finally {
      setLoading(false)
    }
  }

  async function handleDeleteMovie(id) {
    if (!confirm('Delete this movie and all its reviews?')) return
    setError('')
    try {
      const res = await fetch(`${API_BASE}/api/movies/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Delete failed')
      setMovies(prev => prev.filter(m => m._id !== id))
      setView({ name: 'home', payload: null })
    } catch (err) {
      setError(err.message)
    }
  }

  // Called after adding a movie or review where we want the list refreshed
  function refresh() {
    fetchMovies()
  }

  return (
    <div className="min-h-screen flex flex-col bg-hero bg-cover bg-center text-black">
      <Header onNavigate={(v) => setView(v)} />

      <main className="flex-1 max-w-6xl mx-auto px-4 py-10 w-full">
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-800 rounded">{error}</div>
        )}

        {view.name === 'home' && (
          <MovieList
            movies={movies}
            loading={loading}
            onViewDetail={(id) => setView({ name: 'detail', payload: id })}
          />
        )}

        {view.name === 'add' && (
          <AddMovie
            apiBase={API_BASE}
            onDone={() => { setView({ name: 'home' }); refresh(); }}
            onCancel={() => setView({ name: 'home' })}
            setError={setError}
          />
        )}

        {view.name === 'detail' && (
          <MovieDetail
            apiBase={API_BASE}
            movieId={view.payload}
            onBack={() => setView({ name: 'home' })}
            onDelete={handleDeleteMovie}
            onReviewAdded={() => refresh()}
            setError={setError}
          />
        )}

        {view.name === 'about' && (
          <section className="bg-white/60 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-2">About Movie Review App</h2>
            <p className="text-gray-800">
              Minimal frontend built with React + Vite + Tailwind. Connects to the backend
              at <code>{API_BASE}</code> and supports adding movies and reviews.
            </p>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
