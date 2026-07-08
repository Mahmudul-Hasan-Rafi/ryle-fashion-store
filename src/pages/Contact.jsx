import { useState } from 'react'
import useThemeStore from '../store/themeStore'

export default function Contact() {
  const dark = useThemeStore((state) => state.dark)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className={`min-h-screen pt-32 pb-20 px-8 ${dark ? 'bg-black text-white' : 'bg-white text-black'}`}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold uppercase tracking-widest mb-2">Contact Us</h1>
        <p className={`mb-12 tracking-widest text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
          We'd love to hear from you.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Left - Form */}
          <div>
            {sent && (
              <p className="text-green-500 mb-6 text-sm uppercase tracking-widest">
                ✓ Message sent successfully!
              </p>
            )}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className={`text-xs uppercase tracking-widest mb-1 block ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  placeholder="Your name"
                  className={`w-full bg-transparent border px-4 py-3 focus:outline-none transition ${
                    dark ? 'border-gray-700 text-white focus:border-white placeholder-gray-600'
                         : 'border-gray-300 text-black focus:border-black placeholder-gray-400'
                  }`}
                />
              </div>
              <div>
                <label className={`text-xs uppercase tracking-widest mb-1 block ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  placeholder="your@email.com"
                  className={`w-full bg-transparent border px-4 py-3 focus:outline-none transition ${
                    dark ? 'border-gray-700 text-white focus:border-white placeholder-gray-600'
                         : 'border-gray-300 text-black focus:border-black placeholder-gray-400'
                  }`}
                />
              </div>
              <div>
                <label className={`text-xs uppercase tracking-widest mb-1 block ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={5}
                  placeholder="Write your message..."
                  className={`w-full bg-transparent border px-4 py-3 focus:outline-none transition resize-none ${
                    dark ? 'border-gray-700 text-white focus:border-white placeholder-gray-600'
                         : 'border-gray-300 text-black focus:border-black placeholder-gray-400'
                  }`}
                />
              </div>
              <button
                type="submit"
                className={`px-8 py-3 text-sm uppercase tracking-widest transition w-fit ${
                  dark ? 'bg-white text-black hover:bg-gray-200'
                       : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right - Site Contact Info + Social */}
          <div className="flex flex-col gap-8 text-sm">
            <div>
              <p className={`text-xs uppercase tracking-widest mb-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Email</p>
              <p>support@ryle.com</p>
            </div>
            <div>
              <p className={`text-xs uppercase tracking-widest mb-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Phone</p>
              <p>+880 1234 567890</p>
            </div>
            <div>
              <p className={`text-xs uppercase tracking-widest mb-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Follow Us</p>
              <div className="flex gap-4 mt-1">
                {/* Instagram */}
                <a href="https://instagram.com" target="_blank" rel="noreferrer"
                  className={`hover:opacity-60 transition`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608C4.516 2.497 5.783 2.225 7.15 2.163 8.416 2.105 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.197.157 3.355.745 2.014 2.086.673 3.427.085 5.269 0 7.124-.013 8.404 0 8.813 0 12c0 3.187.013 3.596.072 4.876.085 1.855.673 3.697 2.014 5.038 1.341 1.341 3.183 1.929 5.038 2.014C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.855-.085 3.697-.673 5.038-2.014 1.341-1.341 1.929-3.183 2.014-5.038.059-1.28.072-1.689.072-4.876 0-3.187-.013-3.596-.072-4.876-.085-1.855-.673-3.697-2.014-5.038C20.645.745 18.803.157 16.948.072 15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                  </svg>
                </a>
                {/* Facebook */}
                <a href="https://facebook.com" target="_blank" rel="noreferrer"
                  className="hover:opacity-60 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
                  </svg>
                </a>
                {/* Twitter/X */}
                <a href="https://twitter.com" target="_blank" rel="noreferrer"
                  className="hover:opacity-60 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                {/* TikTok */}
                <a href="https://tiktok.com" target="_blank" rel="noreferrer"
                  className="hover:opacity-60 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}