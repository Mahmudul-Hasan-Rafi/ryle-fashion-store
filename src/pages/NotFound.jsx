import { Link } from 'react-router-dom'
import { useTheme } from '../store/themeStore'

export default function NotFound() {
  const { dark } = useTheme()

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 transition-colors duration-300 ${dark ? 'bg-black text-white' : 'bg-white text-black'}`}>
      <div className="text-center">
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">Error 404</p>
        <h1 className="text-8xl font-bold mb-4">404</h1>
        <p className="text-gray-400 mb-8">The page you're looking for doesn't exist.</p>
        <Link
          to="/"
          className={`px-8 py-3 text-sm uppercase tracking-widest font-semibold transition ${dark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'}`}
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}