import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTheme } from '../store/themeStore'

export default function Login() {
  const { dark } = useTheme()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    localStorage.setItem('ryle_user', JSON.stringify({ email: form.email, name: form.email.split('@')[0] }))
    navigate('/profile')
  }

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 transition-colors duration-300 ${dark ? 'bg-[#0e0e0e] text-white' : 'bg-gray-50 text-black'}`}>
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 shadow-2xl">

        {/* Left Panel */}
        <div className="relative bg-[#0e0e0e] p-12 flex flex-col justify-between overflow-hidden">
          {/* Decorative circles - grey only */}
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full border border-gray-700 opacity-40" />
          <div className="absolute -top-8 -right-8 w-48 h-48 rounded-full border border-gray-600 opacity-30" />
          <div className="absolute top-8 -right-4 w-32 h-32 rounded-full border border-gray-500 opacity-20" />

          {/* Logo */}
          <Link to="/" className="flex gap-1 w-fit">
            {['R','Y','L','E'].map((letter) => (
              <span key={letter} style={{fontFamily:'Ultra, serif'}}
                className="border-2 border-white w-10 h-10 flex items-center justify-center text-xl text-white">
                {letter}
              </span>
            ))}
          </Link>

          {/* Center text */}
          <div>
            <h1 className="text-4xl font-bold text-white leading-tight mb-4">
              Login to Your<br />Account
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed">
              Discover the latest fashion trends.<br />
              New collections added every week.
            </p>
          </div>

          {/* Bottom tagline */}
          <p className="text-gray-600 text-xs uppercase tracking-widest">
            Style is a way to say who you are
          </p>
        </div>

        {/* Right Panel */}
        <div className={`p-12 flex flex-col justify-center ${dark ? 'bg-[#141414]' : 'bg-white'}`}>
          <h2 className="text-2xl font-bold uppercase tracking-widest mb-8">Sign In</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Email */}
            <div className={`flex items-center border px-4 py-3 gap-3 transition ${dark ? 'border-gray-700 focus-within:border-white' : 'border-gray-300 focus-within:border-black'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="text-gray-400 shrink-0" viewBox="0 0 24 24">
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({...form, email: e.target.value})}
                className={`w-full text-sm focus:outline-none bg-transparent ${dark ? 'text-white placeholder-gray-600' : 'text-black placeholder-gray-400'}`}
                placeholder="Email address"
              />
            </div>

            {/* Password */}
            <div className={`flex items-center border px-4 py-3 gap-3 transition ${dark ? 'border-gray-700 focus-within:border-white' : 'border-gray-300 focus-within:border-black'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="text-gray-400 shrink-0" viewBox="0 0 24 24">
                <path d="M12 1a5 5 0 0 0-5 5v2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6a5 5 0 0 0-5-5zm0 2a3 3 0 0 1 3 3v2H9V6a3 3 0 0 1 3-3zm0 9a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>
              </svg>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={form.password}
                onChange={(e) => setForm({...form, password: e.target.value})}
                className={`w-full text-sm focus:outline-none bg-transparent ${dark ? 'text-white placeholder-gray-600' : 'text-black placeholder-gray-400'}`}
                placeholder="Password"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-gray-200 transition shrink-0">
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 5C5.636 5 2 12 2 12s3.636 7 10 7 10-7 10-7-3.636-7-10-7zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2 2l20 20M6.71 6.71A10.94 10.94 0 0 0 2 12s3.636 7 10 7a10.9 10.9 0 0 0 5.29-1.71M9.88 9.88A3 3 0 0 0 12 15a3 3 0 0 0 2.12-5.12M12 7c6.364 0 10 7 10 7a17.9 17.9 0 0 1-2.08 3"/>
                  </svg>
                )}
              </button>
            </div>

            {/* Forgot password */}
            <div className="text-right">
              <span className={`text-xs underline cursor-pointer ${dark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'} transition`}>
                Forgot Password?
              </span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className={`w-full py-3 text-sm uppercase tracking-widest font-semibold transition mt-1 ${
                dark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              Login to Your Account →
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className={`flex-1 h-px ${dark ? 'bg-gray-700' : 'bg-gray-200'}`} />
            <span className="text-xs text-gray-400 uppercase tracking-widest">or</span>
            <div className={`flex-1 h-px ${dark ? 'bg-gray-700' : 'bg-gray-200'}`} />
          </div>

          {/* Social buttons - coming soon */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => alert('Google login coming soon!')}
              className={`flex items-center gap-3 w-full border px-4 py-3 text-sm hover:opacity-70 transition ${dark ? 'border-gray-700 text-white' : 'border-gray-300 text-black'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign in with Google
            </button>
            <button
              onClick={() => alert('Facebook login coming soon!')}
              className={`flex items-center gap-3 w-full border px-4 py-3 text-sm hover:opacity-70 transition ${dark ? 'border-gray-700 text-white' : 'border-gray-300 text-black'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
              </svg>
              Sign in with Facebook
            </button>
          </div>

          <p className="text-center text-sm text-gray-400 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className={`underline font-medium ${dark ? 'text-white' : 'text-black'}`}>
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}