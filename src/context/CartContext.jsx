import { createContext, useContext, useReducer, useState, useCallback, useRef } from "react";
import { cartReducer, initialState } from "./CartReducer";
import { Products } from "../data/Products";

import {
    getCart,
    addToCart as addToCartAPI,
    updateCartQuantity as updateCartQuantityAPI,
    removeCartItem as removeCartItemAPI,
    clearCart as clearCartAPI,
} from "../services/cartApi";

const CartContext = createContext();

export function CartProvider({ children }) {

    const [state, dispatch] = useReducer(
        cartReducer,
        initialState
    );

    const [isCartLoading, setIsCartLoading] = useState(false);
    const [Error, setError] = useState("");

    // Convert database cart items into your existing product structure
    const mapCartItems = (items) => {
        return items.map((cartItem) => {
            const product = Products.find(
                (p) => p.id === cartItem.productId
            );

            if (!product) return null;

            return {
                ...product,
                id: product.id,
                cartItemId: cartItem.id,
                quantity: cartItem.quantity,
            };
        }).filter(Boolean);
    };

    // Load logged-in user's cart
    const loadCart = useCallback(async () => {
        setIsCartLoading(true);

        try {
            const data = await getCart();

            dispatch({
                type: "SET_CART",
                payload: mapCartItems(data.items),
            });

        } catch (error) {
            console.error("Failed to load cart:", error);
            throw error;
        } finally {
            setIsCartLoading(false);
        }
    }, []);

    // Add product to database cart
    const addProduct = async (productId) => {
        const data = await addToCartAPI(productId, 1);

        dispatch({
            type: "SET_CART",
            payload: mapCartItems(data.items),
        });
    };

    // Update quantity in database
    const updateQueue = useRef(Promise.resolve());

    const updateQuantity = (cartItemId, quantity) => {

        updateQueue.current = updateQueue.current
            .catch(() => { })
            .then(async () => {

                try {
                    // First update backend
                    let data;

                    if (quantity <= 0) {
                        data = await removeCartItemAPI(cartItemId);
                    } else {
                        data = await updateCartQuantityAPI(
                            cartItemId,
                            quantity
                        );
                    }

                    // Update frontend only after backend success
                    dispatch({
                        type: "SET_CART",
                        payload: mapCartItems(data.items),
                    });

                    setError("");

                } catch (error) {

                    if (error.status === 429) {
                        setError(
                            "Please wait before updating your cart."
                        );
                        return;
                    }

                    setError(error.message || "Unable to update cart.");

                    // Restore actual cart data from backend
                    await loadCart();
                }
            });

        return updateQueue.current;
    };

    // Remove one item
    const removeItem = async (cartItemId) => {
        const data = await removeCartItemAPI(cartItemId);

        dispatch({
            type: "SET_CART",
            payload: mapCartItems(data.items),
        });
    };

    // Clear entire cart
    const clearUserCart = async () => {
        await clearCartAPI();

        dispatch({
            type: "SET_CART",
            payload: [],
        });
    };

    // Clear only frontend state (used during logout)
    const resetCart = () => {
        dispatch({
            type: "SET_CART",
            payload: [],
        });
    };

    return (
        <CartContext.Provider
            value={{
                state,
                dispatch,
                loadCart,
                addProduct,
                updateQuantity,
                removeItem,
                clearUserCart,
                resetCart,
                isCartLoading,
                Error
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
