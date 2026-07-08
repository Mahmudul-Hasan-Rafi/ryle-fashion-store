import { Link } from 'react-router-dom'
import { useTheme } from '../store/themeStore'

export default function OrderConfirmation() {
  const { dark } = useTheme()
  const orderNumber = Math.floor(Math.random() * 900000 + 100000)

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 transition-colors duration-300 ${dark ? 'bg-black text-white' : 'bg-white text-black'}`}>
      <div className="text-center max-w-md">
        <div className={`w-20 h-20 rounded-full border-2 flex items-center justify-center text-3xl mx-auto mb-8 ${dark ? 'border-white' : 'border-black'}`}>
          ✓
        </div>
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">Order Confirmed</p>
        <h1 className="text-4xl font-bold uppercase tracking-widest mb-4">Thank You!</h1>
        <p className="text-gray-400 mb-2">Your order has been placed successfully.</p>
        <p className="text-sm text-gray-400 mb-8">Order #{orderNumber}</p>
        <div className={`border p-6 mb-8 text-left ${dark ? 'border-gray-800' : 'border-gray-200'}`}>
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">What's next?</p>
          <p className="text-sm mb-2">📦 Your order is being processed</p>
          <p className="text-sm mb-2">📧 Confirmation email will be sent</p>
          <p className="text-sm">🚚 Delivery within 3-5 business days</p>
        </div>
        <Link
          to="/products"
          className={`px-8 py-3 text-sm uppercase tracking-widest font-semibold transition ${dark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'}`}
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}