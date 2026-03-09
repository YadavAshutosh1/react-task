import Header from "../components/Header"
import Footer from "../components/Footer"
import CartItem from "../components/CartItem"
import { useCartStore } from "../store/useCartStore"
import { Link } from "react-router-dom"

function Cart() {
    const { cartItems } = useCartStore()
    const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Your Shopping Cart 🛒</h1>

                {cartItems.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-sm p-12 text-center border border-gray-100">
                        <div className="text-6xl mb-4">💨</div>
                        <h2 className="text-xl font-semibold text-gray-600 mb-4">Your cart is empty!</h2>
                        <Link
                            to="/"
                            className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-full font-medium hover:bg-indigo-700 transition"
                        >
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Items List */}
                        <div className="lg:col-span-2 space-y-4">
                            {cartItems.map((item) => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </div>

                        {/* Summary */}
                        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 h-fit sticky top-24">
                            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-4">Order Summary</h2>
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal ({cartItems.length} items)</span>
                                    <span>₹{totalPrice.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Delivery Fee</span>
                                    <span className="text-green-600 font-medium">FREE</span>
                                </div>
                                <div className="border-t pt-3 flex justify-between items-center text-lg font-bold text-gray-900">
                                    <span>Total Amount</span>
                                    <span className="text-indigo-600 text-2xl">₹{totalPrice.toLocaleString()}</span>
                                </div>
                            </div>

                            <button
                                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg active:scale-[0.98]"
                                onClick={() => {
                                    alert("Order Placed Successfully!")
                                }}
                            >
                                Checkout Now
                            </button>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    )
}

export default Cart

