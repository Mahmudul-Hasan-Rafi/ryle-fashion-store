import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import useThemeStore from '../store/themeStore'

const slides = [
  {
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600",
    tag: "New Collection 2026",
    title: "Wear Your Style",
    sub: "Discover the latest trends in fashion.",
  },
  {
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1600",
    tag: "Women's Collection",
    title: "Elegant & Bold",
    sub: "Express yourself through fashion.",
  },
  {
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1600",
    tag: "Men's Collection",
    title: "Sharp & Modern",
    sub: "Redefine your wardrobe this season.",
  },
  {
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600",
    tag: "Accessories",
    title: "The Final Touch",
    sub: "Complete your look with RYLE.",
  },
]

export default function Home() {
  const dark = useThemeStore((state) => state.dark)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setCurrent((current - 1 + slides.length) % slides.length)
  const next = () => setCurrent((current + 1) % slides.length)

  return (
    <div>
      <style>{`
  .shop-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    outline: none;
    border: 0;
    vertical-align: middle;
    text-decoration: none;
    font-family: inherit;
    font-size: 14px;
    font-weight: 600;
    color: #ffffff;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    padding: 1.1em 2.5em;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 2px solid rgba(255, 255, 255, 0.6);
    border-radius: 0.75em;
    transform-style: preserve-3d;
    transition: background 150ms cubic-bezier(0, 0, 0.58, 1), transform 150ms cubic-bezier(0, 0, 0.58, 1);
  }
  .shop-btn::before {
    position: absolute;
    content: '';
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.15);
    border-radius: inherit;
    box-shadow: 0 0 0 2px rgba(255,255,255,0.4), 0 0.625em 0 0 rgba(0,0,0,0.5);
    transform: translate3d(0, 0.75em, -1em);
    transition: transform 150ms cubic-bezier(0, 0, 0.58, 1), box-shadow 150ms cubic-bezier(0, 0, 0.58, 1);
  }
  .shop-btn:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translate(0, 0.25em);
    color: #ffffff;
  }
  .shop-btn:hover::before {
    box-shadow: 0 0 0 2px rgba(255,255,255,0.4), 0 0.5em 0 0 rgba(0,0,0,0.5);
    transform: translate3d(0, 0.5em, -1em);
  }
  .shop-btn:active {
    background: rgba(255, 255, 255, 0.25);
    transform: translate(0em, 0.75em);
  }
  .shop-btn:active::before {
    box-shadow: 0 0 0 2px rgba(255,255,255,0.4), 0 0 rgba(0,0,0,0.5);
    transform: translate3d(0, 0, -1em);
  }

  /* Smaller Shop Now button on mobile */
  @media (max-width: 767px) {
    .shop-btn {
      font-size: 11px;
      padding: 0.65em 1.5em;
      gap: 6px;
      border-radius: 0.6em;
    }
  }
`}</style>

      {/* Hero Carousel */}
      <section className="relative h-screen overflow-hidden">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
              <p className="text-xs sm:text-sm uppercase tracking-widest text-gray-300 mb-2 sm:mb-4">{slide.tag}</p>
              <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold mb-3 sm:mb-6">{slide.title}</h1>
              <p className="text-gray-300 text-sm sm:text-lg mb-6 sm:mb-10 max-w-md">{slide.sub}</p>

              <Link to="/products" className="shop-btn">
                <span>Shop Now</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </div>
        ))}

        {/* Arrow buttons - hidden on mobile, visible from tablet up */}
        <button onClick={prev} className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 hover:bg-white/40 text-white items-center justify-center text-2xl transition backdrop-blur-sm rounded-full">‹</button>
        <button onClick={next} className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 hover:bg-white/40 text-white items-center justify-center text-2xl transition backdrop-blur-sm rounded-full">›</button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-white w-8' : 'bg-white/50 w-2'}`} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className={`py-16 px-8 transition-colors duration-300 ${dark ? 'bg-black text-white' : 'bg-white text-black'}`}>
        <h2 className="text-3xl font-bold text-center mb-10 uppercase tracking-widest">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {['Men', 'Women', 'Accessories'].map((cat) => (
            <Link to="/products" key={cat} className={`rounded-xl p-12 text-center transition cursor-pointer ${dark ? 'bg-gray-900 hover:bg-gray-800' : 'bg-gray-100 hover:bg-gray-200'}`}>
              <h3 className="text-xl font-semibold uppercase tracking-widest">{cat}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}