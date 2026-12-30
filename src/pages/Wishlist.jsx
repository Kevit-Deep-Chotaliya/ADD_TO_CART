import { Heart, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { ProductCard } from "../components/ProductCard";
import { toast } from "react-toastify";

export default function Wishlist() {

    const navigate = useNavigate();

    const { wishlistItems, wishlistCount, isWishlistLoading, wishlistError, isClearingWishlist, clearAllWishlistItems } = useWishlist();

    //Loading state
    if (isWishlistLoading) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <p className="text-gray-600 dark:text-gray-300">
                    Loading your wishlist...
                </p>
            </div>
        )
    }

    if (isWishlistLoading) {
        return (
            <div className="mx-auto max-w-7xl px-4 py-10">
                <h1 className="mb-8 text-2xl font-bold">
                    My Wishlist
                </h1>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {[1, 2, 3, 4].map((item) => (
                        <div
                            key={item}
                            className="animate-pulse overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700"
                        >
                            <div className="h-56 bg-gray-200 dark:bg-gray-700" />

                            <div className="space-y-3 p-4">
                                <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-700" />
                                <div className="h-4 w-1/2 rounded bg-gray-200 dark:bg-gray-700" />
                                <div className="h-9 rounded bg-gray-200 dark:bg-gray-700" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    //Empty wishlist
    if (wishlistItems.length === 0) {
        return (
            <div className="mx-auto my-20 flex w-full max-w-md flex-col items-center justify-center rounded-xl
                border border-gray-200 bg-white px-6 py-12 text-center shadow-lg transition-colors
                dark:border-gray-700 dark:bg-gray-800">
                <Heart
                    size={65}
                    strokeWidth={1.5}
                    className="mb-4 text-red-500"
                />

                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    Your Wishlist is empty
                </h1>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    You haven't saved any products yet. Explore our products and add your favourites!
                </p>

                <button
                    onClick={() => navigate("/")}
                    className="mt-6 cursor-pointer rounded-lg bg-lime-200 px-6 py-2.5 text-sm font-semibold text-lime-950 transition-colors duration-200 hover:bg-lime-300 active:bg-lime-400"
                >
                    Explore Products
                </button>
            </div>
        )
    }

    const handleClearWishlist = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to remove all products from your wishlist?"
        );

        if (!confirmed) return;

        try {
            await clearAllWishlistItems();

            toast.success("Wishlist cleared successfully", {
                toastId: "wishlist-toast",
            });
        } catch (error) {
            toast.error(
                error.message || "Unable to clear wishlist",
                { toastId: "wishlist-toast" }
            );
        }
    };

    return (
        <div className="mx-auto my-10 w-full px-4 xl:w-5/6">

            {/* Breadcrumb */}
            <div className="flex items-center text-sm gap-2 text-gray-500 dark:text-gray-400">
                <h1
                    onClick={() => navigate("/")}
                    className="cursor-pointer hover:text-lime-700"
                >
                    Home &gt;
                </h1>

                <h2 className="font-medium text-gray-900 dark:text-white">
                    Wishlist
                </h2>
            </div>

            {/* Heading */}
            <div className="mb-8 flex items-center justify-between gap-4">

                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
                        MY WISHLIST
                    </h1>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {wishlistCount} saved {wishlistCount === 1 ? "product" : "products"}
                    </p>
                </div>

                <div className="flex items-center gap-3">

                    {wishlistItems.length > 0 && (
                        <button
                            type="button"
                            onClick={handleClearWishlist}
                            disabled={isClearingWishlist || isWishlistLoading}
                            className="flex items-center gap-2 rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-200 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-red-950 dark:text-red-400 dark:hover:bg-red-900"
                        >
                            <Trash2 size={17} />

                            {isClearingWishlist
                                ? "Clearing..."
                                : "Clear Wishlist"}
                        </button>
                    )}

                    <Heart
                        size={30}
                        className="fill-red-500 text-red-500"
                    />

                </div>

            </div>

            {/* Error */}
            {wishlistError && (
                <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 
                    text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                    {wishlistError}
                </div>
            )}

            {/* Wishlist Products */}
            <div className="mt-8 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 
                lg:grid-cols-3 xl:grid-cols-4">
                {wishlistItems.map((item) => {
                    return <ProductCard
                        key={item.id}
                        item={item}
                    />
                })}
            </div>

        </div>
    )
}