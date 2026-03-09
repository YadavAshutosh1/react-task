import { Link } from "react-router-dom"
import { useAuthStore } from "../store/useAuthStore"
import { useCartStore } from "../store/useCartStore"
function Header() {
    const cartItems = useCartStore((state) => state.cartItems)
    const isLoggedIn = useAuthStore((state) => state.isLoggedIn)
    const user = useAuthStore((state) => state.user)
    const logout = useAuthStore((state) => state.logout)
    const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0)

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <span className="text-2xl">🛍️</span>
                        <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            ShopKart
                        </span>
                    </Link>

                    {/* Nav Links */}
                    <nav className="flex items-center gap-6">
                        <Link
                            to="/"
                            className="text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-200"
                        >
                            Home
                        </Link>

                        <Link
                            to="/cart"
                            className="relative text-gray-700 hover:text-indigo-600 transition-all duration-200 p-2"
                        >
                            <span className="text-2xl">🛒</span>
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse shadow-sm">
                                    {totalItems}
                                </span>
                            )}
                        </Link>

                        {/* Auth */}
                        {isLoggedIn ? (
                            <div className="flex items-center gap-3">
                                <span className="text-sm text-gray-600 hidden sm:inline">
                                    Hi, <span className="font-semibold text-indigo-600">{user?.name || user?.email}</span>
                                </span>
                                <button
                                    onClick={logout}
                                    className="px-4 py-1.5 text-sm font-medium text-red-600 border border-red-300 rounded-full hover:bg-red-50 transition-all duration-200 cursor-pointer"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="px-5 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full hover:from-indigo-600 hover:to-purple-600 shadow-md hover:shadow-lg transition-all duration-200"
                            >
                                Login
                            </Link>
                        )}
                    </nav>
                </div>
            </div>
        </header>
    )
}

export default Header
