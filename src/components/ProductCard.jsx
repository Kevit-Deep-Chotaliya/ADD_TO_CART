import { useState, useRef } from "react";
import { useCart } from "../context/CartContext";
import { getProductImage } from "../utils/productImages";
import formatPrice from "../utils/formatPrice";
import { useWishlist } from "../context/WishlistContext";
import { Heart } from "lucide-react";
import { toast } from "react-toastify";

export const ProductCard = ({ item }) => {

    const { addProduct } = useCart();
    const [cartError, setCartError] = useState("");
    const { wishlistIds, toggleWishlistItems, updatingProductIds } = useWishlist();
    const [wishlistError, setWishlistError] = useState("");

    //Check whether product is already saved
    const isWishlisted = wishlistIds.includes(item.id);

    //Check whether wishlist is updated or not
    const isWishlistUpdated = updatingProductIds.includes(item.id);

    const wishlistClickLock = useRef(false);

    const handleAddToCart = async () => {
        setCartError("");
        try {
            await addProduct(item.id);
        } catch (error) {

            if (error.status === 429) {
                setCartError(
                    "Please wait before adding more items."
                )
                return;
            }
            setCartError(error.message || "Unable to add product");
        }
    };

    //Toggle Wishlist
    const handleWishlist = async () => {
        if (isWishlistUpdated) return;

        try {
            const result = await toggleWishlistItems(item.id);

            if (result?.blocked) return;

            toast.dismiss("wishlist-toast");

            toast.success(
                isWishlisted
                    ? "Removed from wishlist"
                    : "Added to wishlist",
                {
                    toastId: "wishlist-toast",
                    position: "top-right",
                    autoClose: 2000,
                    closeOnClick: true,
                    pauseOnHover: true,
                }
            );
        } catch (error) {
            toast.dismiss("wishlist-toast");

            toast.error(
                error.message || "Unable to update wishlist",
                {
                    toastId: "wishlist-toast",
                    position: "top-right",
                    autoClose: 2000,
                }
            );
        }
    };

    return (
        <div className="flex w-full relative isolate z-0 min-h-[30.75rem] flex-col justify-between rounded-xl bg-white py-4 shadow-md transition-shadow duration-300 hover:shadow-lg sm:w-72 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <div>

                {/* Product Image */}
                <div className="group relative h-56 w-full overflow-hidden">

                    <img
                        src={getProductImage(item.img)}
                        alt={item.name}
                        className="h-full w-full object-contain p-2 transition-transform duration-300 ease-in-out group-hover:scale-110"
                    />

                    {/* Wishlist Heart Button */}
                    <button
                        type="button"
                        onClick={handleWishlist}
                        disabled={isWishlistUpdated}
                        aria-label={
                            isWishlisted
                                ? "Remove from wishlist"
                                : "Add to wishlist"
                        }
                        aria-pressed={isWishlisted}
                        className="absolute right-3 top-3 z-10 rounded-full bg-white/90 dark:bg-gray-900/90 p-2 shadow-md border border-gray-200 dark:border-gray-600 transition hover:scale-110 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        <Heart
                            size={21}
                            strokeWidth={2}
                            className={`transition-colors duration-200 ${isWishlisted
                                ? "fill-red-500 text-red-500"
                                : "text-gray-500 dark:text-gray-200"
                                }`}
                        />
                    </button>

                </div>
                <div className="mt-6 space-y-2 px-4">
                    <h2 className="truncate text-[15px] font-bold text-gray-900 dark:text-white" title={item.name}>
                        {item.name}
                    </h2>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Size:</span>
                        <span className="font-medium text-gray-800 dark:text-gray-300">{item.size}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Color:</span>
                        <span className="font-medium text-gray-800 dark:text-gray-300">{item.color}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Price:</span>
                        <span className="font-semibold text-lime-700 dark:text-lime-400">₹{formatPrice(item.price)}</span>
                    </div>
                </div>
            </div>

            {/* Buttons and errors */}
            <div className="mt-4 px-4">
                <button
                    className="w-full cursor-pointer rounded-lg bg-lime-200 py-2 text-sm font-semibold text-lime-950 transition-colors duration-200 hover:bg-lime-300 active:bg-lime-400"
                    onClick={handleAddToCart}>
                    Add to Cart
                </button>

                {/* Cart Error */}
                {cartError && (
                    <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5">

                        <div className="flex items-center gap-2">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                                !
                            </span>

                            <p className="text-sm font-bold text-red-700">
                                Too Many Requests!
                            </p>
                        </div>

                        <div className="my-2 border-t border-red-200" />

                        <p className="text-xs leading-relaxed text-red-600">
                            {cartError}
                        </p>

                    </div>
                )}

                {/* Wishlist error */}
                {wishlistError &&
                    <p className="mt-2 text-center text-xs text-red-600 dark:text-red-400">
                        {wishlistError}
                    </p>
                }
            </div>
        </div>
    )
};


