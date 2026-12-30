import { createContext, useCallback, useState, useContext, useRef } from "react";
import {
    getWishlist,
    addToWishlist,
    removeFromWishlist,
    clearWishlist
} from "../services/wishlistApi";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
    const [wishlistItems, setWishlistItems] = useState([]);
    const [isWishlistLoading, setIsWishlistLoading] = useState(false);
    const [wishlistError, setWishlistError] = useState("");
    const [updatingProductIds, setUpdatingProductIds] = useState([]);
    const [isClearingWishlist, setIsClearingWishlist] = useState(false);

    const inFlightProductIds = useRef(new Set());

    const isClearingWishlistRef = useRef(null);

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


    const runWishlistUpdate = async (productId, action) => {

        if (isClearingWishlistRef.current) {
            return { blocked: true }
        }
        // Block if this product is already locked
        if (inFlightProductIds.current.has(productId)) {
            console.log("Duplicate click blocked:", productId);
            return { blocked: true };
        }

        // Lock immediately
        inFlightProductIds.current.add(productId);

        setUpdatingProductIds((prev) => [...prev, productId]);

        try {
            return await action();
        } finally {
            // Keep product locked for 1000ms after API completion
            setTimeout(() => {
                inFlightProductIds.current.delete(productId);

                setUpdatingProductIds((prev) =>
                    prev.filter((id) => id !== productId)
                );
            }, 500);
        }
    };

    // Add product to wishlist
    const addWishlistItem = (productId) => {
        return runWishlistUpdate(productId, async () => {
            const data = await addToWishlist(productId);
            const product = data.item?.product;

            if (product) {
                setWishlistItems((prev) =>
                    prev.some((item) => item.id === productId)
                        ? prev
                        : [
                            ...prev,
                            {
                                ...product,
                                wishlistItemId: data.item.id,
                            },
                        ]
                );
            }

            return data;
        });
    };

    // Remove product from wishlist
    const removeWishlistItem = (productId) => {
        return runWishlistUpdate(productId, async () => {
            const data = await removeFromWishlist(productId);

            setWishlistItems((prev) =>
                prev.filter((item) => item.id !== productId)
            );

            return data;
        });
    };

    //Clear entire wishlist
    const clearAllWishlistItems = async () => {

        if (
            isClearingWishlistRef.current ||
            inFlightProductIds.current.size > 0 ||
            wishlistItems.length === 0 
        ) {
            return;
        }

        isClearingWishlistRef.current = true;
        setIsClearingWishlist(true);

        try {
            const data = await clearWishlist();
            setWishlistItems([]);

            return data;
        } finally {
            isClearingWishlistRef.current = false;
            setIsClearingWishlist(false);
        }

    }

    // Toggle wishlist
    const toggleWishlistItems = (productId) => {
        return runWishlistUpdate(productId, async () => {
            const isSaved = wishlistItems.some(
                (item) => item.id === productId
            );

            if (isSaved) {
                const data = await removeFromWishlist(productId);

                setWishlistItems((prev) =>
                    prev.filter((item) => item.id !== productId)
                );

                return data;
            }

            const data = await addToWishlist(productId);
            const product = data.item?.product;

            if (product) {
                setWishlistItems((prev) =>
                    prev.some((item) => item.id === productId)
                        ? prev
                        : [
                            ...prev,
                            {
                                ...product,
                                wishlistItemId: data.item.id,
                            },
                        ]
                );
            }

            return data;
        });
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
                isClearingWishlist,
                updatingProductIds,
                wishlistError,
                loadWishlist,
                addWishlistItem,
                removeWishlistItem,
                toggleWishlistItems,
                resetWishlist,
                clearAllWishlistItems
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
