import { createContext, useContext, useReducer, useEffect } from "react";
import { cartReducer, initialState } from "./CartReducer";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, initialState, (initialState) => {
        try {
            const savedCart = localStorage.getItem("cart");

            return savedCart
                ? { ...initialState, cartItems: JSON.parse(savedCart) }
                : initialState;
        } catch (error) {
            console.error("Failed to load cart", error);
            return initialState;
        }
    });

    useEffect(() => {
        localStorage.setItem(
            "cart",
            JSON.stringify(state.cartItems),
        )
    }, [state.cartItems])

    return (
        <CartContext.Provider value={{ state, dispatch }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    return useContext(CartContext);
}
