import Header from "../components/Header"
import Hero from "../components/Hero"
import ProductGrid from "../components/ProductGrid"
import Footer from "../components/Footer"

function Home() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />
            <Hero />
            <ProductGrid />
            <Footer />
        </div>
    )
}

export default Home
