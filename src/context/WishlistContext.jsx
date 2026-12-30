import { createContext, useCallback, useState, useContext } from "react";
import { getWishlist, addToWishlist, removeFromWishlist } from "../services/wishlistApi";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {

    const [wishlistItems, setWishlistItems] = useState([]);
    const [isWishlistLoading, setIsWishlistLoading] = useState(false);
    const [wishlistError, setWishlistError] = useState("");

    //Load wishlist belonging to the logged-in users
    const loadWishlist = useCallback(async () => {
        setIsWishlistLoading(true);
        setWishlistError("");

        try {
            const data = await getWishlist();

            // Keep the product data in the same shape as your Product entity
            const products = data.item.map((wishlistItem) => ({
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

    // Add product
    const addWishlistItem = async (productId) => {
        setWishlistError("");

        try {
            const data = await addToWishlist(productId);

            // Add returned product to local state if not already present
            if (data.item?.product) {
                const product = {
                    ...data.item.product,
                    wishlistItemId: data.item.id,
                };

                setWishlistItems((previousItems) => {
                    const alreadyExists = previousItems.some(
                        (item) => item.id === productId
                    );

                    if (alreadyExists) {
                        return previousItems;
                    }

                    return [...previousItems, product];
                });
            }

            return data;

        } catch (error) {
            setWishlistError(
                error.message || "Unable to add product to wishlist."
            );
            throw error;
        }
    };

    //Remove product
    const removeWishlistItem = async (productId) => {
        setWishlistError("");

        try {
            await removeFromWishlist(productId);

            setWishlistItems((previousItems) =>
                previousItems.filter(
                    (item) => item.id !== productId
                )
            );

        } catch (error) {
            setWishlistError(
                error.message || "Unable to remove product from wishlist."
            );
            throw error;
        }
    };

    const toggleWishlistItems = async (productId) => {
        const isSaved = wishlistItems.some(
            (item) => item.id === productId
        );

        if (isSaved) {
            await removeWishlistItem(productId);
        }
        else {
            await addWishlistItem(productId);
        }
    }

    //Clear frontend wishlist state during logout
    const resetWishlist = useCallback(() => {
        setWishlistItems([]);
        setWishlistError("");
        setIsWishlistLoading(false);
    }, []);

    // Product IDs used by ProductCard heart buttons
    const wishlistIds = wishlistItems.map(
        (item) => item.id
    );

    return (
        <WishlistContext.Provider
            value={{
                wishlistItems,
                wishlistIds,
                wishlistCount: wishlistItems.length,

                isWishlistLoading,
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