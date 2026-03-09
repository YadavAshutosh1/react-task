import { Link } from "react-router-dom"

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl">🛍️</span>
                            <span className="text-xl font-bold text-white">ShopKart</span>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Your one-stop destination for premium products at amazing prices.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/" className="hover:text-white transition-colors">Home</Link>
                            </li>
                            <li>
                                <Link to="/cart" className="hover:text-white transition-colors">Cart</Link>
                            </li>
                            <li>
                                <Link to="/login" className="hover:text-white transition-colors">Login</Link>
                            </li>
                            <li>
                                <Link to="/register" className="hover:text-white transition-colors">Register</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Categories</h3>
                        <ul className="space-y-2 text-sm">
                            <li><span className="hover:text-white transition-colors cursor-pointer">Electronics</span></li>
                            <li><span className="hover:text-white transition-colors cursor-pointer">Footwear</span></li>
                            <li><span className="hover:text-white transition-colors cursor-pointer">Accessories</span></li>
                            <li><span className="hover:text-white transition-colors cursor-pointer">Lifestyle</span></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Contact</h3>
                        <ul className="space-y-2 text-sm">
                            <li>📧 support@shopkart.com</li>
                            <li>📞 +91 98765 43210</li>
                            <li>📍 Mumbai, India</li>
                        </ul>
                    </div>
                </div>

                {/* Divider & Copyright */}
                <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} ShopKart. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
