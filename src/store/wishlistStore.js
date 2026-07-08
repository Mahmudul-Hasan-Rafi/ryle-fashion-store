import { create } from 'zustand'

const useWishlistStore = create((set) => ({
  wishlist: [],
  toggleWishlist: (product) => set((state) => {
    const exists = state.wishlist.find(p => p.id === product.id)
    return {
      wishlist: exists
        ? state.wishlist.filter(p => p.id !== product.id)
        : [...state.wishlist, product]
    }
  }),
  isWishlisted: (id) => (state) => state.wishlist.some(p => p.id === id),
}))

export default useWishlistStore