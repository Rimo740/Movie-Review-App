import React, { useState } from 'react'

export default function AddReview({ apiBase, movieId, onDone, setError }) {
  const [form, setForm] = useState({ reviewerName: '', rating: 5, comment: '' })
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e) {
    e && e.preventDefault()
    setError('')
    if (!form.rating) return setError('Rating required')
    setSaving(true)
    try {
      const res = await fetch(`${apiBase}/api/reviews/movie/${movieId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.message || 'Create review failed')
      }
      await res.json()
      setForm({ reviewerName: '', rating: 5, comment: '' })
      onDone && onDone()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/40 p-4 rounded">
      <h3 className="font-semibold mb-2">Add Review</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
        <input placeholder="Your name" value={form.reviewerName} onChange={e => setForm({...form, reviewerName: e.target.value})} className="p-2 rounded border" />
        <select value={form.rating} onChange={e => setForm({...form, rating: Number(e.target.value)})} className="p-2 rounded border">
          <option value={5}>5 - Excellent</option>
          <option value={4}>4 - Very Good</option>
          <option value={3}>3 - Good</option>
          <option value={2}>2 - Fair</option>
          <option value={1}>1 - Poor</option>
        </select>
        <div />
      </div>

      <div className="mb-2">
        <textarea placeholder="Your comment" value={form.comment} onChange={e => setForm({...form, comment: e.target.value})} rows={3} className="w-full p-2 rounded border" />
      </div>

      <div className="flex gap-2">
        <button type="submit" disabled={saving} className="px-3 py-1 rounded bg-gradient-to-r from-glassPrimary to-glassSecondary text-white">
          {saving ? 'Posting…' : 'Post Review'}
        </button>
      </div>
    </form>
  )
}
