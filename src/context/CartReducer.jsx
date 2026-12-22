export const initialState = {
    cartItems: [],
}

export function cartReducer(state, action) {
    switch (action.type) {
        case "ADD_TO_CART": {
            const item = action.payload;

            const existingItem = state.cartItems.find(
                (cartItem) => cartItem.id === item.id
            )

            if (existingItem) {
                return {
                    ...state,
                    cartItems: state.cartItems.map((cartItem) =>
                        cartItem.id === item.id
                            ? { ...cartItem, quantity: cartItem.quantity + 1 }
                            : cartItem
                    ),
                };
            }
            return {
                ...state,
                cartItems: [...state.cartItems, { ...item, quantity: 1 }]
            };
        }

        case "DECREMENT": {
            const id = action.payload;

            return {
                ...state,
                cartItems: state.cartItems.map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                ).filter((item) => item.quantity > 0),
            }
        }

        case "INCREMENT": {
            const id = action.payload;

            return {
                ...state,
                cartItems: state.cartItems.map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item)
            }
        }

        case "UPDATE_QUANTITY": {
            const { cartItemId, quantity } = action.payload;

            return {
                ...state,

                cartItems: state.cartItems
                    .filter(Boolean)
                    .map(item =>
                        item.cartItemId === cartItemId
                            ? { ...item, quantity }
                            : item
                    )
                    .filter(item => item.quantity > 0)
            };
        }

        case "REMOVE_FROM_CART": {
            const id = action.payload;

            return {
                ...state,
                cartItems: state.cartItems.filter((item) =>
                    item.id !== id),
            }
        }

        case "CLEAR_CART": {
            return {
                ...state,
                cartItems: [],
            }
        }
        default:
            return state;

        case "SET_CART":
            return {
                ...state,
                cartItems: action.payload,
            };
    }
}

