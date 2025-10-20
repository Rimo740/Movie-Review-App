import React from 'react'
import MovieCard from './MovieCard'

export default function MovieList({ movies, loading, onViewDetail }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Movies</h2>
        <div className="text-sm text-gray-700">{movies?.length ?? 0} movies</div>
      </div>

      {loading ? (
        <div>Loading…</div>
      ) : movies.length === 0 ? (
        <div className="text-gray-700">No movies yet. Add one!</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {movies.map(m => (
            <MovieCard key={m._id} movie={m} onView={() => onViewDetail(m._id)} />
          ))}
        </div>
      )}
    </section>
  )
}
