// useAuthStore.js - Zustand Auth Store
//
// State:
//   user: null       → Current logged-in user object { name, email }
//   isLoggedIn: false → Boolean flag for auth status
//
// Actions:
//   login(userData)  → Set user data and isLoggedIn to true
//   logout()         → Clear user data and isLoggedIn to false
//
// Example Usage:
//   import { useAuthStore } from '../store/useAuthStore'
//   const { user, isLoggedIn, login, logout } = useAuthStore()

import { create } from 'zustand'

export const useAuthStore = create((set) => ({
    user: null,
    isLoggedIn: false,
    login: (userData) => set({ user: userData, isLoggedIn: true }),
    logout: () => set({ user: null, isLoggedIn: false }),
}))
