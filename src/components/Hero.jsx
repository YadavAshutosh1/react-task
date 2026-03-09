function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
            {/* Decorative circles */}
            <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
                <div className="text-center">
                    <p className="text-sm font-semibold tracking-wider uppercase text-indigo-200 mb-4 animate-fade-in">
                        ✨ New Collection 2026
                    </p>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                        Discover Amazing
                        <br />
                        <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                            Products
                        </span>
                    </h1>
                    <p className="text-lg sm:text-xl text-indigo-100 max-w-2xl mx-auto mb-8">
                        Shop the best deals on electronics, fashion, accessories & more.
                        Premium quality at unbeatable prices.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="#products"
                            className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold bg-white text-indigo-600 rounded-full hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5"
                        >
                            🛒 Shop Now
                        </a>
                        <a
                            href="#products"
                            className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold border-2 border-white/40 text-white rounded-full hover:bg-white/10 transition-all duration-300"
                        >
                            Explore Collection →
                        </a>
                    </div>

                    {/* Stats */}
                    <div className="mt-14 grid grid-cols-3 gap-6 max-w-md mx-auto">
                        <div>
                            <p className="text-3xl font-bold">500+</p>
                            <p className="text-sm text-indigo-200">Products</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold">10K+</p>
                            <p className="text-sm text-indigo-200">Customers</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold">4.9★</p>
                            <p className="text-sm text-indigo-200">Rating</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
