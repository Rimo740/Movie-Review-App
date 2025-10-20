import React, { useState } from 'react'

export default function AddMovie({ apiBase, onDone, onCancel, setError }) {
  const [form, setForm] = useState({ title: '', year: '', genre: '', director: '', description: '', posterUrl: '' })
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e) {
    e && e.preventDefault()
    setError('')
    if (!form.title.trim()) return setError('Title is required')
    setSaving(true)
    try {
      const payload = {
        title: form.title,
        year: form.year ? Number(form.year) : undefined,
        genre: form.genre,
        director: form.director,
        description: form.description,
        posterUrl: form.posterUrl
      }
      const res = await fetch(`${apiBase}/api/movies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.message || 'Create failed')
      }
      await res.json()
      onDone && onDone()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="bg-white/60 p-6 rounded-lg shadow-md max-w-2xl">
      <h2 className="text-xl font-bold mb-3">Add Movie</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full p-2 rounded border" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">Year</label>
            <input value={form.year} onChange={e => setForm({...form, year: e.target.value})} className="w-full p-2 rounded border" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Genre</label>
            <input value={form.genre} onChange={e => setForm({...form, genre: e.target.value})} className="w-full p-2 rounded border" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Director</label>
          <input value={form.director} onChange={e => setForm({...form, director: e.target.value})} className="w-full p-2 rounded border" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Poster URL</label>
          <input value={form.posterUrl} onChange={e => setForm({...form, posterUrl: e.target.value})} className="w-full p-2 rounded border" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full p-2 rounded border" rows={4} />
        </div>

        <div className="flex gap-2">
          <button type="submit" disabled={saving} className="px-4 py-2 rounded bg-gradient-to-r from-glassPrimary to-glassSecondary text-white">
            {saving ? 'Saving…' : 'Create Movie'}
          </button>
          <button type="button" onClick={onCancel} className="px-4 py-2 rounded border">Cancel</button>
        </div>
      </form>
    </section>
  )
}
