import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

function Login() {
    const navigate = useNavigate();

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

            // Support either refreshToken or refresh_token
            const refreshToken = data.refreshToken || data.refresh_token;

            if (refreshToken) {
                localStorage.setItem("refreshToken", refreshToken);
            }

            localStorage.setItem("user", JSON.stringify(data.user));

            navigate("/");

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-[80vh] items-center justify-center bg-lime-50 px-4 py-10">

            <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">

                <h1 className="mb-2 text-center text-3xl font-bold">
                    Welcome Back!
                </h1>

                <p className="mb-6 text-center text-gray-500">
                    Login to continue shopping.
                </p>

                {error && (
                    <p className="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-600">
                        {error}
                    </p>
                )}

                <form onSubmit={handleLogin} className="space-y-4">

                    <div>
                        <label className="mb-1 block font-medium">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            className="w-full rounded-lg border p-3 outline-none focus:border-lime-600"
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-1 block font-medium">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            className="w-full rounded-lg border p-3 outline-none focus:border-lime-600"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-lime-600 py-3 font-semibold text-white hover:bg-lime-700 disabled:opacity-60"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="mt-5 text-center text-sm text-gray-600">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="font-semibold text-lime-700"
                    >
                        Register
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
