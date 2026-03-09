// useCartStore.js - Zustand Cart Store
//
// State:
//   cartItems: []  → Array of { id, name, price, image, quantity }
//
// Actions:
//   addToCart(product)    → Add a product to cart (or increase qty if exists)
//   removeFromCart(id)    → Remove a product from cart by id
//   increaseQty(id)      → Increase quantity of a cart item by 1
//   decreaseQty(id)      → Decrease quantity of a cart item by 1 (remove if qty = 0)
//   clearCart()           → Empty the entire cart
//
// Example Usage:
//   import { useCartStore } from '../store/useCartStore'
//   const { cartItems, addToCart } = useCartStore()

import { create } from 'zustand'

export const useCartStore = create((set) => ({
    cartItems: [],
    addToCart: (product) => set((state) => {
        const existingItem = state.cartItems.find((item) => item.id === product.id)

        if (existingItem) {
            return {
                cartItems: state.cartItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                ),
            }
        }

        return {
            cartItems: [...state.cartItems, { ...product, quantity: 1 }],
        }
    }),
    
    removeFromCart: (id) =>
        set((state) => ({
            cartItems: state.cartItems.filter((item) => item.id !== id),
        })),

    increaseQty: (id) =>
        set((state) => ({
            cartItems: state.cartItems.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            ),
        })),

    decreaseQty: (id) =>
        set((state) => {
            const item = state.cartItems.find((item) => item.id === id)

            if (item.quantity === 1) {
                return {
                    cartItems: state.cartItems.filter((item) => item.id !== id),
                }
            }

            return {
                cartItems: state.cartItems.map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity - 1 } : item
                ),
            }
        }),

    clearCart: () => set({ cartItems: [] }),
}))
