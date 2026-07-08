import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import useCartStore from '../store/cartStore'
import useThemeStore from '../store/themeStore'

function ProfileIcon({ color }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7" />
      <path d="M16.5 16.5l1.5-1.5 2 2-1.5 1.5M16.5 16.5l2 2" />
      <path d="M14 19l1.5-1.5" />
    </svg>
  )
}

export default function Navbar() {
  const cartItems = useCartStore((state) => state.cartItems)
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0)
  const dark = useThemeStore((state) => state.dark)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const [user, setUser] = useState(null)
  const location = useLocation()

  const hideAuthPages = ['/', '/login', '/register'].includes(location.pathname)

  useEffect(() => {
    const stored = localStorage.getItem('ryle_user')
    if (stored) setUser(JSON.parse(stored))
  }, [location])

  const iconColor = dark ? 'white' : 'black'

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 px-8 py-4 flex items-center justify-between transition-colors duration-300 ${dark ? 'bg-black text-white' : 'bg-white text-black border-b border-gray-200'}`}>

      {/* Logo */}
      <Link to="/" className="flex gap-1">
        {['R','Y','L','E'].map((letter) => (
          <span key={letter} style={{fontFamily:'Ultra, serif'}} className={`border-2 w-10 h-10 flex items-center justify-center text-xl transition-colors duration-300 ${dark ? 'border-white text-white' : 'border-black text-black'}`}>
            {letter}
          </span>
        ))}
      </Link>

      {/* Center */}
      <div className="flex items-center gap-8 text-sm uppercase tracking-widest">
        <Link to="/" className={`transition ${dark ? 'hover:text-gray-400' : 'hover:text-gray-500'}`}>Home</Link>
        <Link to="/products" className={`transition ${dark ? 'hover:text-gray-400' : 'hover:text-gray-500'}`}>Shop</Link>
        <button
          onClick={toggleTheme}
          className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${dark ? 'bg-white' : 'bg-black'}`}
        >
          <span className={`absolute top-1 w-4 h-4 rounded-full transition-all duration-300 ${dark ? 'left-1 bg-black' : 'left-7 bg-white'}`} />
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">

        {/* Profile button — always visible */}
        {user ? (
          <Link to="/profile" className="flex items-center gap-2 group">
            {user.photo ? (
              <img src={user.photo} alt={user.name} className="w-9 h-9 rounded-full object-cover border-2 border-current" />
            ) : (
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors ${dark ? 'border-white bg-white text-black' : 'border-black bg-black text-white'}`}>
                {user.name[0].toUpperCase()}
              </div>
            )}
            <span className={`text-xs uppercase tracking-widest transition ${dark ? 'text-white group-hover:text-gray-400' : 'text-black group-hover:text-gray-500'}`}>
              {user.name}
            </span>
          </Link>
        ) : (
          <Link to="/register" className="flex items-center gap-2 group">
            <ProfileIcon color={iconColor} />
            <span className={`text-xs uppercase tracking-widest transition ${dark ? 'text-white group-hover:text-gray-400' : 'text-black group-hover:text-gray-500'}`}>
              Profile
            </span>
          </Link>
        )}

        {/* Hidden on home, login, register pages */}
        {!hideAuthPages && (
          <>
            {!user && (
              <Link to="/login" className={`text-sm uppercase tracking-widest transition ${dark ? 'hover:text-gray-400' : 'hover:text-gray-500'}`}>
                Login
              </Link>
            )}
            <Link to="/cart" className={`text-sm uppercase tracking-widest transition ${dark ? 'hover:text-gray-400' : 'hover:text-gray-500'}`}>
              Cart ({totalItems})
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}