import { createContext, useCallback, useState, useContext } from "react";
import {
    getWishlist,
    addToWishlist,
    removeFromWishlist,
} from "../services/wishlistApi";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
    const [wishlistItems, setWishlistItems] = useState([]);
    const [isWishlistLoading, setIsWishlistLoading] = useState(false);
    const [wishlistError, setWishlistError] = useState("");
    const [updatingProductIds, setUpdatingProductIds] = useState([]);

    // Load wishlist belonging to the logged-in user
    const loadWishlist = useCallback(async () => {
        setIsWishlistLoading(true);
        setWishlistError("");

        try {
            const data = await getWishlist();

            // Backend returns { items: [...], total: number }
            const products = (data.items ?? []).map((wishlistItem) => ({
                ...wishlistItem.product,
                wishlistItemId: wishlistItem.id,
            }));

            setWishlistItems(products);
        } catch (error) {
            console.error("Failed to load wishlist:", error);

            setWishlistError(
                error.message || "Unable to load wishlist."
            );

            throw error;
        } finally {
            setIsWishlistLoading(false);
        }
    }, []);

    // Add product to wishlist
    const addWishlistItem = async (productId) => {
        setUpdatingProductIds((prev) => [...prev, productId]);

        try {
            const data = await addToWishlist(productId);
            const product = data.item?.product;

            if (product) {
                setWishlistItems((prev) => {
                    const alreadyExists = prev.some(
                        (item) => item.id === productId
                    );

                    if (alreadyExists) return prev;

                    return [
                        ...prev,
                        {
                            ...product,
                            wishlistItemId: data.item.id,
                        },
                    ];
                });
            }

            return data;
        } finally {
            setUpdatingProductIds((prev) =>
                prev.filter((id) => id !== productId)
            );
        }
    };

    // Remove product from wishlist
    const removeWishlistItem = async (productId) => {
        setUpdatingProductIds((prev) => [...prev, productId]);

        try {
            const data = await removeFromWishlist(productId);

            setWishlistItems((prev) =>
                prev.filter((item) => item.id !== productId)
            );

            return data;
        } finally {
            setUpdatingProductIds((prev) =>
                prev.filter((id) => id !== productId)
            );
        }
    };

    // Toggle wishlist
    const toggleWishlistItems = async (productId) => {
        const isSaved = wishlistItems.some(
            (item) => item.id === productId
        );

        if (isSaved) {
            return await removeWishlistItem(productId);
        }

        return await addWishlistItem(productId);
    };

    // Reset wishlist during logout
    const resetWishlist = useCallback(() => {
        setWishlistItems([]);
        setWishlistError("");
        setIsWishlistLoading(false);
        setUpdatingProductIds([]);
    }, []);

    const wishlistIds = wishlistItems.map((item) => item.id);

    return (
        <WishlistContext.Provider
            value={{
                wishlistItems,
                wishlistIds,
                wishlistCount: wishlistItems.length,
                isWishlistLoading,
                updatingProductIds,
                wishlistError,
                loadWishlist,
                addWishlistItem,
                removeWishlistItem,
                toggleWishlistItems,
                resetWishlist,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);

    if (!context) {
        throw new Error(
            "useWishlist must be used inside WishlistProvider"
        );
    }

    return context;
}
