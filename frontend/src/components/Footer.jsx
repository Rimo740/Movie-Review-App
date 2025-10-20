import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-white/5">
      <div className="max-w-6xl mx-auto px-4 py-4 text-sm text-gray-700 flex items-center justify-between">
        <div>© {new Date().getFullYear()} Movie Review App</div>
        <div>Built for learning • Minimal frontend</div>
      </div>
    </footer>
  )
}
