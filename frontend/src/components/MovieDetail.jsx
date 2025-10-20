import React, { useEffect, useState } from 'react'
import AddReview from './AddReview'

export default function MovieDetail({ apiBase, movieId, onBack, onDelete, onReviewAdded, setError }) {
  const [movieData, setMovieData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    if (!movieId) return
    fetchDetail()
    // eslint-disable-next-line
  }, [movieId, refreshKey])

  async function fetchDetail() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${apiBase}/api/movies/${movieId}`)
      if (!res.ok) throw new Error('Failed to load movie')
      const data = await res.json()
      setMovieData(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    onDelete(movieId)
  }

  function afterReview() {
    setRefreshKey(k => k + 1)
    onReviewAdded && onReviewAdded()
  }

  if (loading) return <div>Loading…</div>
  if (!movieData) return <div className="text-gray-700">Movie not found.</div>

  const { movie, reviews, averageRating, reviewsCount } = movieData

  return (
    <section className="bg-white/60 p-6 rounded-lg shadow-md">
      <div className="flex items-start gap-6 mb-4">
        <div className="w-28 h-40 bg-gray-200 rounded overflow-hidden">
          {movie.posterUrl ? <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover" /> : <div className="p-4 text-sm">No poster</div>}
        </div>
        <div className="flex-1">
          <div className="flex items-start gap-3">
            <h2 className="text-2xl font-bold">{movie.title}</h2>
            <div className="ml-auto text-right">
              <div className="text-sm text-gray-600">{movie.year || ''}</div>
              <div className="text-sm text-gray-600">Genre: {movie.genre || '—'}</div>
            </div>
          </div>
          <p className="mt-3 text-gray-800">{movie.description}</p>

          <div className="mt-4 flex items-center gap-2">
            <button onClick={onBack} className="px-3 py-1 rounded bg-white/10">Back</button>
            <button onClick={handleDelete} className="px-3 py-1 rounded bg-red-600 text-white">Delete Movie</button>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <strong>Reviews</strong> ({reviewsCount}) {averageRating ? `• Avg: ${averageRating.toFixed(1)}/5` : ''}
      </div>

      <div className="space-y-3 mb-6">
        {reviews.length === 0 ? <div className="text-gray-700">No reviews yet — be the first!</div> :
          reviews.map(r => (
            <div key={r._id} className="p-3 bg-white/40 rounded border">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold">{r.reviewerName}</div>
                  <div className="text-sm text-gray-700">{r.comment}</div>
                </div>
                <div className="text-sm text-gray-600">{r.rating}/5</div>
              </div>
            </div>
          ))
        }
      </div>

      <AddReview apiBase={apiBase} movieId={movie._id} onDone={afterReview} setError={setError} />
    </section>
  )
}
