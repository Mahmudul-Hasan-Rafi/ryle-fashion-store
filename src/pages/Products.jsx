import { useState } from 'react'
import products from '../data/products'
import useCartStore from '../store/cartStore'
import useThemeStore from '../store/themeStore'
import useWishlistStore from '../store/wishlistStore'

const categories = ['All', 'Men', 'Women', 'Accessories']
const styles = ['Casual', 'Formal', 'Streetwear', 'Minimalist']
const sizes = ['XS', 'S', 'M', 'L', 'XL']
const prices = ['Under $30', '$30 - $60', '$60 - $100', 'Over $100']

function FilterSection({ title, options, selected, onSelect, type = 'radio' }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="border-b border-gray-800 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center w-full text-xs uppercase tracking-widest font-bold mb-2"
      >
        {title}
        <span className="text-lg leading-none">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="flex flex-col gap-2 mt-3">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => onSelect(opt)}
              className={`text-left text-sm py-0.5 tracking-wide transition flex items-center gap-2 ${
                selected === opt ? 'text-white font-semibold' : 'text-gray-500 hover:text-white'
              }`}
            >
              <span className={`w-3 h-3 border rounded-sm flex-shrink-0 transition ${
                selected === opt ? 'bg-white border-white' : 'border-gray-600'
              }`} />
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Products() {
  const addToCart = useCartStore((state) => state.addToCart)
  const { wishlist, toggleWishlist } = useWishlistStore()
  const dark = useThemeStore((state) => state.dark)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedStyle, setSelectedStyle] = useState('')
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedPrice, setSelectedPrice] = useState('')
  const [sort, setSort] = useState('default')

  const filtered = products
    .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
    .sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : 0)

  function resetAll() {
    setSelectedCategory('All')
    setSelectedStyle('')
    setSelectedSize('')
    setSelectedPrice('')
    setSort('default')
  }

  const isWishlisted = (id) => wishlist.some(p => p.id === id)

  return (
    <div className={`pt-20 min-h-screen transition-colors duration-300 ${dark ? 'bg-black text-white' : 'bg-white text-black'}`}>

      {/* Top bar */}
      <div className={`flex justify-between items-center px-8 py-4 border-b ${dark ? 'border-gray-800' : 'border-gray-200'}`}>
        <p className="text-sm uppercase tracking-widest text-gray-500">{filtered.length} Products</p>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className={`border text-sm px-3 py-1 uppercase tracking-widest focus:outline-none ${dark ? 'bg-black border-gray-700 text-white' : 'bg-white border-gray-300 text-black'}`}
        >
          <option value="default">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`w-52 shrink-0 px-5 py-6 border-r sticky top-20 self-start min-h-screen ${dark ? 'border-gray-800' : 'border-gray-200'}`}>
          <div className="flex justify-between items-center mb-4">
            <p className="text-xs uppercase tracking-widest font-bold">Filters</p>
            <button onClick={resetAll} className="text-xs uppercase tracking-widest text-gray-500 hover:text-white transition">Reset</button>
          </div>

          <FilterSection title="Categories" options={categories} selected={selectedCategory} onSelect={setSelectedCategory} />
          <FilterSection title="Style" options={styles} selected={selectedStyle} onSelect={setSelectedStyle} />

          {/* Sizes */}
          <div className={`border-b py-4 ${dark ? 'border-gray-800' : 'border-gray-200'}`}>
            <p className="text-xs uppercase tracking-widest font-bold mb-3">Sizes</p>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size === selectedSize ? '' : size)}
                  className={`w-10 h-10 text-xs border transition ${
                    selectedSize === size
                      ? 'bg-white text-black border-white'
                      : dark ? 'border-gray-700 text-gray-400 hover:border-white hover:text-white' : 'border-gray-300 text-gray-500 hover:border-black hover:text-black'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <FilterSection title="Price" options={prices} selected={selectedPrice} onSelect={setSelectedPrice} />
        </aside>

        {/* Product Grid */}
        <main className="flex-1 px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((product, i) => (
              <div key={product.id} className="group cursor-pointer">

                {/* Colorful background card */}
                <div
                  className="relative overflow-hidden rounded-2xl"
                  style={{ backgroundColor: product.bg }}
                >
                  {/* NEW badge */}
                  {i < 2 && (
                    <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs px-2 py-1 uppercase tracking-widest z-10 rounded">
                      New
                    </span>
                  )}

                  {/* Wishlist heart */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transition hover:bg-white/40"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill={isWishlisted(product.id) ? 'red' : 'none'} stroke={isWishlisted(product.id) ? 'red' : 'white'} strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                  </button>

                  {/* Product image */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-75 object-cover group-hover:scale-105 transition duration-500"
                  />

                  {/* Add to cart overlay */}
                  <button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-0 left-0 right-0 bg-black/80 text-white py-3 text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition duration-300 backdrop-blur-sm"
                  >
                    Add to Cart
                  </button>
                </div>

                {/* Product info */}
                <div className="mt-3 px-1">
                  <p className="text-xs text-gray-400 uppercase tracking-widest">{product.category}</p>
                  <div className="flex justify-between items-center mt-1">
                    <h3 className={`font-medium ${dark ? 'text-white' : 'text-black'}`}>{product.name}</h3>
                    <p className={`text-sm font-bold ${dark ? 'text-white' : 'text-black'}`}>${product.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16 px-8 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <p className="text-xs uppercase tracking-widest font-bold mb-4">Categories</p>
            {['Men', 'Women', 'Accessories', 'New Arrivals'].map(l => (
              <p key={l} className="text-gray-400 text-sm mb-2 hover:text-white cursor-pointer transition">{l}</p>
            ))}
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest font-bold mb-4">Support</p>
            {['About Us', 'Contact', 'Shipping & Returns', 'Size Guide'].map(l => (
              <p key={l} className="text-gray-400 text-sm mb-2 hover:text-white cursor-pointer transition">{l}</p>
            ))}
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest font-bold mb-4">Contact Us</p>
            <p className="text-gray-400 text-sm mb-2">Dhaka, Bangladesh</p>
            <p className="text-gray-400 text-sm mb-2">ryle@fashion.com</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest font-bold mb-4">Newsletter</p>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent border border-gray-600 px-3 py-2 text-sm text-white mb-2 focus:outline-none focus:border-white transition"
            />
            <button className="w-full bg-white text-black text-xs uppercase tracking-widest py-2 hover:bg-gray-200 transition">
              Subscribe
            </button>
          </div>
        </div>
        <p className="text-center text-gray-600 text-xs mt-10 uppercase tracking-widest">© 2026 RYLE. All rights reserved.</p>
      </footer>
    </div>
  )
}