import { Link } from 'react-router-dom'
import { Home, Search, Zap } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <div className="w-16 h-16 rounded-2xl bg-tgpu-navy flex items-center justify-center mx-auto mb-6">
        <Zap size={32} className="text-tgpu-gold" aria-hidden="true" />
      </div>
      <h1 className="text-5xl font-extrabold text-gray-900 mb-3">404</h1>
      <p className="text-xl font-semibold text-gray-700 mb-2">Page not found</p>
      <p className="text-gray-500 mb-8">
        The page you're looking for doesn't exist. It may have been moved or the URL is incorrect.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-tgpu-navy text-white font-semibold rounded-xl hover:bg-tgpu-blue transition-colors"
        >
          <Home size={16} aria-hidden="true" /> Go Home
        </Link>
        <Link
          to="/directory"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
        >
          <Search size={16} aria-hidden="true" /> Browse Directory
        </Link>
      </div>
    </div>
  )
}
