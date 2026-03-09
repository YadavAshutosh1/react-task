import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"


import { useAuthStore } from "../store/useAuthStore"

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    const login = useAuthStore((state) => state.login)

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!email || !password) {
            alert("Please fill in all fields")
            return
        }

        // Using Zustand login
        login({ email, name: email.split('@')[0] })
        console.log("Logged in as:", email)
        navigate("/")
    }

    return (
        <div className="flex justify-center items-center h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-2xl shadow-xl w-96 border border-gray-100"
            >
                <div className="text-center mb-6">
                    <span className="text-4xl">🛍️</span>
                    <h2 className="text-2xl font-bold mt-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        Welcome Back
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Login to your account</p>
                </div>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-gray-200 p-3 mb-4 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-gray-200 p-3 mb-6 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all"
                />

                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-3 rounded-lg font-semibold cursor-pointer hover:from-indigo-600 hover:to-purple-600 shadow-md hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
                >
                    Login
                </button>

                <p className="text-center mt-5 text-gray-500 text-sm">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-indigo-600 font-medium hover:underline">
                        Register
                    </Link>
                </p>
            </form>
        </div>
    )
}

export default Login
