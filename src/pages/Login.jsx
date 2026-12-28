import { Eye, EyeOff, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

function Login({ setIsAuthenticated }) {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/users/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    Array.isArray(data.message)
                        ? data.message.join(", ")
                        : data.message || "Login failed"
                );
            }

            localStorage.setItem("accessToken", data.access_token);

            const refreshToken = data.refreshToken || data.refresh_token;

            if (refreshToken) {
                localStorage.setItem("refreshToken", refreshToken);
            }

            localStorage.setItem("user", JSON.stringify(data.user));

            setIsAuthenticated(true);
            navigate("/", { replace: true });

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-lime-300 via-lime-100 to-green-200 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 px-4 py-10 transition-colors duration-300">

            {/* MegaStore Brand */}
            <Link
                to="/"
                className="mb-8 inline-flex items-center gap-2 text-6xl font-extrabold tracking-tight"
            >
                <ShoppingBag
                    size={27}
                    strokeWidth={2.3}
                    className="text-gray-900 hover:text-lime-900 dark:text-lime-400 dark:hover:text-lime-300"
                />

                <span className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                    Mega<span className="text-lime-700 dark:text-lime-400">store</span>
                </span>
            </Link>

            {/* Login Form */}
            <div className="w-full max-w-md rounded-2xl border border-white bg-white/90 p-8 shadow-xl backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/95 dark:shadow-black/30">

                <h1 className="mb-2 text-center text-3xl font-bold text-gray-900 dark:text-white">
                    Welcome Back!
                </h1>

                <p className="mb-6 text-center text-gray-600 dark:text-gray-400">
                    Login to continue shopping.
                </p>

                {error && (
                    <p className="mb-4 rounded-lg border border-red-200 bg-red-100 p-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
                        {error}
                    </p>
                )}

                <form onSubmit={handleLogin} className="space-y-4">

                    {/* Email */}
                    <div>
                        <label className="mb-1 block font-medium text-gray-700 dark:text-gray-200">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            className="w-full rounded-lg border border-gray-400 bg-white p-3 text-gray-900 placeholder:text-gray-600 outline-none transition focus:border-lime-600 focus:ring-2 focus:ring-lime-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-300 dark:focus:border-lime-400 dark:focus:ring-lime-500/20"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="mb-1 block font-medium text-gray-700 dark:text-gray-200">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="w-full rounded-lg border border-gray-400 bg-white p-3 pr-12 text-gray-900 placeholder:text-gray-600 outline-none transition focus:border-lime-600 focus:ring-2 focus:ring-lime-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-300 dark:focus:border-lime-400 dark:focus:ring-lime-500/20"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(prev => !prev)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 transition hover:text-lime-600 dark:text-gray-300 dark:hover:text-lime-400"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-lime-600 py-3 font-semibold text-white transition hover:bg-lime-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-lime-500 dark:text-gray-950 dark:hover:bg-lime-400"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-700 dark:text-gray-300">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="font-bold text-lime-700 hover:text-lime-900 dark:text-lime-400 dark:hover:text-lime-300"
                    >
                        Register
                    </Link>
                </p>

            </div>

            <p className="mt-6 text-sm text-gray-700 dark:text-gray-400">
                © 2026 MegaStore. All rights reserved.
            </p>

        </div>
    );
}

export default Login;
