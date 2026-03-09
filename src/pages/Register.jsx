import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Register() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        if (password !== confirmPassword) {
            alert("password do not match")
            return
        }
        const userData = {
            name,
            email,
            password
        }
        console.log("Registered user:", userData)
        alert("Registration successful! Please login.")
        navigate("/login")
    }

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form onSubmit={handleSubmit}
                className="bg-white p-8 rounded shadow-md w-80">

                <h2 className="text-2xl font-bold mb-6 text-center">
                    Register
                </h2>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border p-2 mb-4 text-black"
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border p-2 mb-4 text-black"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border p-2 mb-4 text-black"
                />

                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full border p-2 mb-4 text-black"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white p-2 rounded cursor-pointer hover:bg-blue-600 transition-colors"
                >
                    Register
                </button>

                <p className="text-center mt-4 text-gray-600">
                    Already have an account?{" "}
                    <Link to="/login" className="text-blue-500 hover:underline">
                        Login
                    </Link>
                </p>
            </form>
        </div>
    )
}

export default Register
