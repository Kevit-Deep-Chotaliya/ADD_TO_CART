import {
    createContext,
    useContext,
    useReducer,
    useState,
    useCallback,
} from "react";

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
    const updateQuantity = async (cartItemId, quantity) => {

        if (quantity <= 0) {
            await removeCartItemAPI(cartItemId);

            await loadCart();
            return;
        }

        const data = await updateCartQuantityAPI(
            cartItemId,
            quantity
        );

        dispatch({
            type: "SET_CART",
            payload: mapCartItems(data.items),
        });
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
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
