import { mockProducts } from "../data/products"
import ProductCard from "./ProductCard"

function ProductGrid() {
    const products = mockProducts

    return (
        <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* Section Header */}
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3">
                    🔥 Trending Products
                </h2>
                <p className="text-gray-500 max-w-lg mx-auto">
                    Handpicked products just for you. Grab them before they're gone!
                </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    )
}

export default ProductGrid
