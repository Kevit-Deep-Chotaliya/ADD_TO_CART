import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ShoppingBag, Heart } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useWishlist } from "../context/WishlistContext";

function Header({ setIsAuthenticated }) {
    const navigate = useNavigate();
    const { state, resetCart } = useCart();
    const { wishlistCount, resetWishlist } = useWishlist();

    const user = JSON.parse(localStorage.getItem("user") || "null");

    const totalItems = state.cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const handleLogout = async () => {
        try {
            const accessToken = localStorage.getItem("accessToken");

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/users/logout`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Logout failed");
            }
        } catch (error) {
            console.error(error);
        } finally {
            resetCart();
            resetWishlist();

            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("user");

            setIsAuthenticated(false);

            navigate("/login", { replace: true });
        }
    };

    return (
        <header className="bg-lime-200 sticky top-0 z-50 shadow-md dark:shadow-black/30 dark:bg-gray-900 border -b border-transparent dark:border-gray-800 transition-colors duration-300">
            <div className="mx-auto flex min-h-20 items-center justify-between px-4 xl:w-5/6">

                {/* Logo */}
                <Link to="/" className="inline-flex items-center gap-2">
                    <ShoppingBag
                        size={27}
                        strokeWidth={2.3}
                        className="text-gray-900 hover:text-lime-900 dark:text-lime-400 dark:hover:text-lime-300"
                    />

                    <span className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                        Mega<span className="text-lime-700 dark:text-lime-400">store</span>
                    </span>
                </Link>

                <div className="flex items-center gap-4">
                    {/* User name */}
                    <span className="hidden font-medium sm:block dark:text-gray-200">
                        Welcome, {user?.name || "User"}
                    </span>

                    {/* Wishlist icon */}
                    <button
                        onClick={() => navigate("/wishlist")}
                        className="relative cursor-pointer"
                        aria-label="wishlist"
                    >
                        <Heart
                            size={21}
                            strokeWidth={2}
                            className="text-gray-900 transition-colors hover:text-red-600 dark:text-white dark:hover:text-red-400"
                        />

                        {wishlistCount > 0 && (
                            <span className="absolute -right-3 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-semibold text-white">
                                {wishlistCount}
                            </span>
                        )}

                    </button>

                    {/* Cart icon */}
                    <button
                        onClick={() => navigate("/cart")}
                        className="relative"
                        aria-label="Shopping cart"
                    >
                        <i className="bx bx-cart text-3xl text-gray-900 xl:text-4xl dark:text-white"></i>

                        {totalItems > 0 && (
                            <span className="absolute -right-2 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-lime-700 dark:bg-lime-500 px-1 text-xs text-white dark:text-gray-950">
                                {totalItems}
                            </span>
                        )}
                    </button>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="rounded-lg bg-lime-700 px-4 py-2 font-semibold text-white hover:bg-lime-800 dark:bg-lime-500 dark:text-gray-950 dark:hover:bg-lime-400 transition-colors"
                    >
                        Logout
                    </button>

                    {/* Theme switching icon */}
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                    </div>

                </div>
            </div>
        </header>
    );
}

export default Header;