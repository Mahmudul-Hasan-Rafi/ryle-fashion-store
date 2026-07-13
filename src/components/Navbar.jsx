import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import useCartStore from '../store/cartStore'
import useThemeStore from '../store/themeStore'

function ProfileIcon({ color }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const hideAuthPages = ['/', '/login', '/register'].includes(location.pathname)
  const isAuthPage = ['/login', '/register'].includes(location.pathname)
  const isHome = location.pathname === '/'

  useEffect(() => {
    const stored = localStorage.getItem('ryle_user')
    if (stored) setUser(JSON.parse(stored))
  }, [location])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const iconColor = dark ? 'white' : 'black'

  // On home page mobile: always white (over image)
  // On other pages mobile: follow theme
  const mobileTextColor = isHome ? 'text-white' : dark ? 'text-white' : 'text-black'
  const mobileLogoColor = isHome
    ? 'border-white text-white'
    : dark ? 'border-white text-white' : 'border-black text-black'
  const mobileHamColor = isHome ? 'bg-white' : dark ? 'bg-white' : 'bg-black'
  const mobileNavBg = isHome ? 'bg-transparent' : dark ? 'bg-black' : 'bg-white border-b border-gray-200'

  return (
    <nav className={`absolute top-0 left-0 w-full z-50 px-4 sm:px-6 md:px-8 py-3 md:py-4 flex items-center justify-between transition-colors duration-300
      ${isHome ? 'bg-transparent text-white' : dark ? 'bg-black text-white' : 'bg-white text-black border-b border-gray-200'}
      ${isAuthPage ? 'hide-on-mobile-auth' : ''}
    `}>

      {/* Logo */}
      <Link to="/" className="flex gap-1 shrink-0">
        {['R','Y','L','E'].map((letter) => (
          <span
            key={letter}
            style={{fontFamily:'Ultra, serif'}}
            className={`border-2 w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center text-sm sm:text-lg md:text-xl transition-colors duration-300
              ${mobileLogoColor}
              ${dark ? 'md:border-white md:text-white' : 'md:border-black md:text-black'}
            `}
          >
            {letter}
          </span>
        ))}
      </Link>

      {/* Center nav - desktop only */}
      <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest">
        <Link to="/" className={`transition ${dark ? 'hover:text-gray-400' : 'hover:text-gray-500'}`}>Home</Link>
        <Link to="/products" className={`transition ${dark ? 'hover:text-gray-400' : 'hover:text-gray-500'}`}>Shop</Link>
        <button
          onClick={toggleTheme}
          className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${dark ? 'bg-white' : 'bg-black'}`}
        >
          <span className={`absolute top-1 w-4 h-4 rounded-full transition-all duration-300 ${dark ? 'left-1 bg-black' : 'left-7 bg-white'}`} />
        </button>
      </div>

      {/* Right - desktop only */}
      <div className="hidden md:flex items-center gap-6">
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

      {/* Mobile: cart + hamburger */}
      <div className="flex md:hidden items-center gap-4">
        {!hideAuthPages && (
          <Link to="/cart" className={`text-xs uppercase tracking-widest ${mobileTextColor}`}>
            Cart ({totalItems})
          </Link>
        )}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col justify-center items-center w-8 h-8 gap-1.5"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 transition-transform duration-300 ${mobileHamColor} ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 transition-opacity duration-300 ${mobileHamColor} ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 transition-transform duration-300 ${mobileHamColor} ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className={`absolute top-full left-0 w-full flex flex-col items-center gap-5 py-6 md:hidden ${dark ? 'bg-black text-white' : 'bg-white text-black border-b border-gray-200'}`}>
          <Link to="/" className="text-sm uppercase tracking-widest">Home</Link>
          <Link to="/products" className="text-sm uppercase tracking-widest">Shop</Link>

          {user ? (
            <Link to="/profile" className="flex items-center gap-2">
              {user.photo ? (
                <img src={user.photo} alt={user.name} className="w-8 h-8 rounded-full object-cover border-2 border-current" />
              ) : (
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${dark ? 'border-white bg-white text-black' : 'border-black bg-black text-white'}`}>
                  {user.name[0].toUpperCase()}
                </div>
              )}
              <span className="text-xs uppercase tracking-widest">{user.name}</span>
            </Link>
          ) : (
            <Link to="/register" className="flex items-center gap-2">
              <ProfileIcon color={iconColor} />
              <span className="text-xs uppercase tracking-widest">Profile</span>
            </Link>
          )}

          {!hideAuthPages && !user && (
            <Link to="/login" className="text-sm uppercase tracking-widest">Login</Link>
          )}

          <button
            onClick={toggleTheme}
            className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${dark ? 'bg-white' : 'bg-black'}`}
          >
            <span className={`absolute top-1 w-4 h-4 rounded-full transition-all duration-300 ${dark ? 'left-1 bg-black' : 'left-7 bg-white'}`} />
          </button>
        </div>
      )}
    </nav>
  )
}