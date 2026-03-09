// CartItem.jsx - Single Cart Item Row Component
// Props: item (object with id, name, price, quantity, image)
// Contains:
// - Item image (small thumbnail)
// - Item name
// - Item price
// - Quantity display with +/- buttons (uses Zustand increaseQty/decreaseQty)
// - Remove button (uses Zustand removeFromCart)
import { useCartStore } from "../store/useCartStore"
function CartItem({ item }) {
    const { increaseQty, decreaseQty, removeFromCart } = useCartStore()

    return (
        <div className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100 gap-4 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-xl border border-gray-100"
                />
                <div>
                    <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-indigo-600 font-bold">₹{item.price.toLocaleString()}</p>
                </div>
            </div>

            <div className="flex items-center justify-between w-full sm:w-auto gap-8">
                {/* Quantity Controls */}
                <div className="flex items-center gap-3 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                    <button
                        onClick={() => decreaseQty(item.id)}
                        className="w-7 h-7 flex items-center justify-center rounded-full bg-white text-gray-600 hover:text-indigo-600 shadow-sm border border-gray-100 transition"
                    >
                        -
                    </button>
                    <span className="w-4 text-center font-bold text-gray-700">{item.quantity}</span>
                    <button
                        onClick={() => increaseQty(item.id)}
                        className="w-7 h-7 flex items-center justify-center rounded-full bg-white text-gray-600 hover:text-indigo-600 shadow-sm border border-gray-100 transition"
                    >
                        +
                    </button>
                </div>

                <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-600 flex items-center gap-1 font-medium transition"
                >
                    <span className="text-xl">🗑️</span>
                    <span className="hidden sm:inline">Remove</span>
                </button>
            </div>
        </div>
    )
}

export default CartItem
