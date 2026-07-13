import { useEffect, useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useThemeStore from '../store/themeStore'
import useWishlistStore from '../store/wishlistStore'

function truncateName(name, maxLength = 10) {
  if (!name) return ''
  return name.length > maxLength ? name.slice(0, maxLength) + '…' : name
}

export default function Profile() {
  const dark = useThemeStore((state) => state.dark)
  const navigate = useNavigate()
  const wishlist = useWishlistStore((state) => state.wishlist)
  const [user, setUser] = useState(null)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: '', email: '' })
  const fileRef = useRef()

  useEffect(() => {
    const stored = localStorage.getItem('ryle_user')
    if (!stored) navigate('/register')
    else {
      const parsed = JSON.parse(stored)
      setUser(parsed)
      setForm({ name: parsed.name, email: parsed.email })
    }
  }, [])

  function saveEdit() {
    const updated = { ...user, ...form }
    localStorage.setItem('ryle_user', JSON.stringify(updated))
    setUser(updated)
    setEditing(false)
  }

  function handlePhoto(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const updated = { ...user, photo: ev.target.result }
      localStorage.setItem('ryle_user', JSON.stringify(updated))
      setUser(updated)
    }
    reader.readAsDataURL(file)
  }

  function logout() {
    localStorage.removeItem('ryle_user')
    navigate('/register')
  }

  if (!user) return null

  const inputClass = `w-full border px-4 py-3 text-sm focus:outline-none transition ${dark ? 'bg-black border-gray-700 text-white focus:border-white' : 'bg-white border-gray-300 text-black focus:border-black'}`

  return (
    <div className={`min-h-screen pt-24 sm:pt-28 px-4 sm:px-6 md:px-8 pb-16 transition-colors duration-300 ${dark ? 'bg-black text-white' : 'bg-white text-black'}`}>
      <div className="max-w-3xl mx-auto">

        {/* Avatar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 sm:mb-10">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative shrink-0">
              {user.photo ? (
                <img src={user.photo} alt={user.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-current" />
              ) : (
                <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-2xl sm:text-3xl font-bold border-2 ${dark ? 'border-white bg-gray-900' : 'border-black bg-gray-100'}`}>
                  {user.name[0].toUpperCase()}
                </div>
              )}
              <button
                onClick={() => fileRef.current.click()}
                className={`absolute bottom-0 right-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs border-2 transition ${dark ? 'bg-black border-white text-white hover:bg-white hover:text-black' : 'bg-white border-black text-black hover:bg-black hover:text-white'}`}
              >
                ✎
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-wide sm:tracking-widest truncate" title={user.name}>
                {truncateName(user.name)}
              </h1>
              <p className="text-gray-400 text-xs sm:text-sm mt-1 truncate">{user.email}</p>
            </div>
          </div>
          <button
            onClick={() => setEditing(!editing)}
            className={`self-start sm:self-auto px-4 sm:px-5 py-2 text-xs uppercase tracking-widest border transition whitespace-nowrap ${dark ? 'border-white hover:bg-white hover:text-black' : 'border-black hover:bg-black hover:text-white'}`}
          >
            {editing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        {/* Edit form */}
        {editing && (
          <div className={`border p-4 sm:p-6 mb-8 sm:mb-10 ${dark ? 'border-gray-800' : 'border-gray-200'}`}>
            <h2 className="text-sm uppercase tracking-widest font-bold mb-6">Edit Profile</h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-xs uppercase tracking-widest text-gray-400 mb-1 block">Full Name</label>
                <input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className={inputClass} />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-gray-400 mb-1 block">Email</label>
                <input value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className={inputClass} />
              </div>
              <button onClick={saveEdit} className={`w-full py-3 text-sm uppercase tracking-widest font-semibold transition ${dark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'}`}>
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-8 sm:mb-10">
          {[{ label: 'Orders', value: '0' }, { label: 'Wishlist', value: wishlist.length }, { label: 'Member Since', value: '2025' }].map(({ label, value }) => (
            <div key={label} className={`border p-3 sm:p-6 text-center ${dark ? 'border-gray-800' : 'border-gray-200'}`}>
              <p className="text-xl sm:text-2xl md:text-3xl font-bold mb-1">{value}</p>
              <p className="text-[9px] sm:text-xs uppercase tracking-wide sm:tracking-widest text-gray-400 leading-tight">{label}</p>
            </div>
          ))}
        </div>

        {/* Wishlist */}
        <h2 className="text-sm font-bold uppercase tracking-widest mb-4 sm:mb-6">My Wishlist</h2>
        {wishlist.length === 0 ? (
          <div className={`border p-6 sm:p-8 text-center mb-8 sm:mb-10 ${dark ? 'border-gray-800' : 'border-gray-200'}`}>
            <p className="text-gray-400 mb-4 text-sm sm:text-base">Your wishlist is empty</p>
            <Link to="/products" className="text-xs uppercase tracking-widest underline">Browse Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-10">
            {wishlist.map(product => (
              <div key={product.id} className={`border p-2 sm:p-3 ${dark ? 'border-gray-800' : 'border-gray-200'}`}>
                <img src={product.image} alt={product.name} className="w-full h-32 sm:h-40 object-cover mb-2" />
                <p className="text-xs sm:text-sm font-semibold truncate">{product.name}</p>
                <p className="text-xs text-gray-400">${product.price}</p>
              </div>
            ))}
          </div>
        )}

        <button onClick={logout} className={`w-full sm:w-auto px-8 py-3 text-sm uppercase tracking-widest border transition ${dark ? 'border-white text-white hover:bg-white hover:text-black' : 'border-black text-black hover:bg-black hover:text-white'}`}>
          Sign Out
        </button>
      </div>
    </div>
  )
}