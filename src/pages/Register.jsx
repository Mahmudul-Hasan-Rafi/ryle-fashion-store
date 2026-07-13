import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useThemeStore from '../store/themeStore'

export default function Register() {
  const dark = useThemeStore((state) => state.dark)
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPass, setShowPass] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    localStorage.setItem('ryle_user', JSON.stringify({ email: form.email, name: form.name }))
    navigate('/profile')
  }

  const filled = (val) => val.length > 0

  return (
    <div className={`min-h-screen flex items-start sm:items-center justify-center px-4 pt-24 sm:pt-28 pb-8 transition-colors duration-300 ${dark ? 'bg-black text-white' : 'bg-gray-50 text-black'}`}>

      <style>{`
        @keyframes rotateBorder1 {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes rotateBorder2 {
          0% { transform: rotate(180deg); }
          100% { transform: rotate(540deg); }
        }
        .border-wrapper {
          position: relative;
          border-radius: 16px;
          padding: 2px;
          overflow: hidden;
          background: transparent;
          isolation: isolate;
          contain: paint;
          clip-path: inset(0 round 16px);
        }
        .border-wrapper::before {
          content: '';
          position: absolute;
          width: 200%;
          height: 200%;
          top: -50%;
          left: -50%;
          background: conic-gradient(
            transparent 0deg,
            transparent 310deg,
            white 345deg,
            white 360deg
          );
          animation: rotateBorder1 5s linear infinite;
        }
        .border-wrapper::after {
          content: '';
          position: absolute;
          width: 200%;
          height: 200%;
          top: -50%;
          left: -50%;
          background: conic-gradient(
            transparent 0deg,
            transparent 310deg,
            rgba(255,255,255,0.5) 345deg,
            rgba(255,255,255,0.5) 360deg
          );
          animation: rotateBorder2 5s linear infinite;
        }
        .card-content {
          position: relative;
          z-index: 10;
          border-radius: 14px;
          margin: 2px;
        }
      `}</style>

      <div className="w-full max-w-md">
        <div className="border-wrapper">
          <div className={`card-content px-6 sm:px-10 py-6 sm:py-12 ${dark ? 'bg-black' : 'bg-white'}`}>

            {/* Logo */}
            <div className="flex justify-center mb-4 sm:mb-8">
              <Link to="/" className="flex gap-1">
                {['R','Y','L','E'].map((letter) => (
                  <span key={letter} style={{fontFamily:'Ultra, serif'}} className={`border-2 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-base sm:text-xl ${dark ? 'border-white text-white' : 'border-black text-black'}`}>
                    {letter}
                  </span>
                ))}
              </Link>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-center mb-2">Create your account</h2>
            <p className="text-center text-xs sm:text-sm text-gray-400 mb-6 sm:mb-8">
              Join RYLE and discover exclusive fashion.<br/>New drops every week.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:gap-4">

              {/* Name */}
              <div className="relative">
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({...form, name: e.target.value})}
                  placeholder="Full name"
                  className={`w-full border rounded-lg px-4 py-2.5 sm:py-3 text-sm focus:outline-none transition-all duration-300 bg-transparent
                    ${filled(form.name)
                      ? dark ? 'border-white text-white' : 'border-black text-black'
                      : dark ? 'border-gray-700 text-white placeholder-gray-500' : 'border-gray-300 text-black placeholder-gray-400'
                    }`}
                />
                {filled(form.name) && (
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-green-400 text-sm">✓</span>
                )}
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})}
                  placeholder="Email address"
                  className={`w-full border rounded-lg px-4 py-2.5 sm:py-3 text-sm focus:outline-none transition-all duration-300 bg-transparent
                    ${filled(form.email)
                      ? dark ? 'border-white text-white' : 'border-black text-black'
                      : dark ? 'border-gray-700 text-white placeholder-gray-500' : 'border-gray-300 text-black placeholder-gray-400'
                    }`}
                />
                {filled(form.email) && (
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-green-400 text-sm">✓</span>
                )}
              </div>

              {/* Password */}
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={(e) => setForm({...form, password: e.target.value})}
                  placeholder="Password"
                  className={`w-full border rounded-lg px-4 py-2.5 sm:py-3 text-sm focus:outline-none transition-all duration-300 bg-transparent pr-12
                    ${filled(form.password)
                      ? dark ? 'border-white text-white' : 'border-black text-black'
                      : dark ? 'border-gray-700 text-white placeholder-gray-500' : 'border-gray-300 text-black placeholder-gray-400'
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPass ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-2.5 sm:py-3 rounded-lg text-sm uppercase tracking-widest font-semibold transition-all duration-300 mt-2 relative overflow-hidden group border border-white text-white"
              >
                <span className="absolute inset-0 bg-white translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-in-out" />
                <span className="relative z-10 group-hover:text-black transition-colors duration-300">Let's Start →</span>
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-4 sm:my-6">
              <div className={`flex-1 h-px ${dark ? 'bg-gray-800' : 'bg-gray-200'}`} />
              <span className="text-xs text-gray-500 uppercase tracking-widest">or</span>
              <div className={`flex-1 h-px ${dark ? 'bg-gray-800' : 'bg-gray-200'}`} />
            </div>

            {/* Social */}
            <div className="flex gap-3">
              <button className={`flex-1 flex items-center justify-center gap-2 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm border transition ${dark ? 'border-gray-700 hover:border-gray-500 text-white' : 'border-gray-300 hover:border-gray-400 text-black'}`}>
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              <button className={`flex-1 flex items-center justify-center gap-2 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm border transition ${dark ? 'border-gray-700 hover:border-gray-500 text-white' : 'border-gray-300 hover:border-gray-400 text-black'}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </button>
            </div>

            <p className="text-center text-xs sm:text-sm text-gray-400 mt-4 sm:mt-6">
              Already have an account?{' '}
              <Link to="/login" className={`font-semibold underline ${dark ? 'text-white' : 'text-black'}`}>Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}