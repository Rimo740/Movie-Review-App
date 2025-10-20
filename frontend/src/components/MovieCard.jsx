import React from 'react'

export default function MovieCard({ movie, onView }) {
  return (
    <article className="p-4 rounded-2xl shadow-lg bg-white/60 border border-gray-200">
      <div className="flex items-start gap-3">
        <div className="w-16 h-24 bg-gray-200 rounded overflow-hidden flex items-center justify-center text-sm text-gray-600">
          {movie.posterUrl ? <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover" /> : 'Poster'}
        </div>
        <div className="flex-1">
          <div className="flex items-start gap-3">
            <h3 className="text-lg font-bold">{movie.title}</h3>
            <span className="ml-auto text-sm text-gray-600">{movie.year || ''}</span>
          </div>
          <p className="mt-2 text-sm text-gray-700 line-clamp-3">{movie.description}</p>
          <div className="mt-3 flex items-center gap-2">
            <button onClick={onView} className="px-3 py-1 rounded bg-gradient-to-r from-glassPrimary to-glassSecondary text-white">View</button>
          </div>
        </div>
      </div>
    </article>
  )
}
