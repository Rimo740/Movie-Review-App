import React from 'react'

export default function Header({ onNavigate }) {
  return (
    <header className="w-full backdrop-blur-sm bg-white/20 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-glassPrimary to-glassSecondary shadow-lg flex items-center justify-center text-white font-bold">MR</div>
          <div>
            <h1 className="text-xl font-extrabold">Movie Review App</h1>
            <p className="text-sm text-gray-700">Simple MERN-friendly frontend</p>
          </div>
        </div>

        <nav className="flex items-center gap-2">
          <button onClick={() => onNavigate({ name: 'home' })} className="px-3 py-2 rounded-md hover:bg-white/10">Home</button>
          <button onClick={() => onNavigate({ name: 'add' })} className="px-3 py-2 rounded-md hover:bg-white/10">Add Movie</button>
          <button onClick={() => onNavigate({ name: 'about' })} className="px-3 py-2 rounded-md hover:bg-white/10">About</button>
        </nav>
      </div>
    </header>
  )
}
