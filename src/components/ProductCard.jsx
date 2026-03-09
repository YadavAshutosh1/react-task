import { useCartStore } from "../store/useCartStore"
function ProductCard({ product }) {
    const addToCart = useCartStore((state) => state.addToCart)
    return (
        <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1">
            {/* Image */}
            <div className="relative overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {product.category}
                </span>
            </div>

            {/* Details */}
            <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                    {product.name}
                </h3>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                    {product.description}
                </p>

                <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-indigo-600">
                        ₹{product.price.toLocaleString()}
                    </span>
                    <button
                        onClick={() => addToCart(product)}
                        className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full hover:from-indigo-600 hover:to-purple-600 shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 cursor-pointer"
                    >
                        Add to Cart 🛒
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProductCard
