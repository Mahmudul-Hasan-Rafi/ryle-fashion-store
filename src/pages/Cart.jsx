import { Link } from 'react-router-dom'
import useCartStore from '../store/cartStore'

export default function Cart() {
  const cartItems = useCartStore((state) => state.cartItems)
  const removeFromCart = useCartStore((state) => state.removeFromCart)
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 text-center">
        <h2 className="text-2xl font-bold uppercase tracking-widest mb-4">Your cart is empty</h2>
        <Link to="/products" className="bg-black text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-gray-800 transition">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="pt-24 px-8 pb-16 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-10 uppercase tracking-widest">Your Cart</h1>

      <div className="flex flex-col gap-6">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center gap-6 border-b pb-6">
            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
            <div className="flex-1">
              <p className="text-xs text-gray-400 uppercase tracking-widest">{item.category}</p>
              <h3 className="font-semibold text-lg">{item.name}</h3>
              <p className="text-gray-500">Qty: {item.quantity}</p>
            </div>
            <p className="font-bold text-lg">${item.price * item.quantity}</p>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 text-sm uppercase hover:text-red-700 transition"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-between items-center border-t pt-6">
        <div>
          <p className="text-gray-400 text-sm uppercase tracking-widest">Total</p>
          <p className="text-3xl font-bold">${total}</p>
        </div>
        <button className="bg-black text-white px-10 py-3 text-sm uppercase tracking-widest hover:bg-gray-800 transition">
          Checkout
        </button>
      </div>
    </div>
  )
}