const API_URL = import.meta.env.VITE_API_URL;

const cartRequest = async (endpoint, options = {}) => {
    const token = localStorage.getItem("accessToken");

    const response = await fetch(`${API_URL}/cart${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...options.headers,
        },
    });

    const text = await response.text();
    const data = text ? JSON.parse(text) : {};

    if (!response.ok) {
        throw new Error(data.message || "Cart request failed");
    }

    return data;
};

export const getCart = () => cartRequest("");

export const addToCart = (productId, quantity = 1) =>
    cartRequest("/items", {
        method: "POST",
        body: JSON.stringify({ productId, quantity }),
    });

export const updateCartQuantity = (itemId, quantity) =>
    cartRequest(`/items/${itemId}`, {
        method: "PATCH",
        body: JSON.stringify({ quantity }),
    });

export const removeCartItem = (itemId) =>
    cartRequest(`/items/${itemId}`, {
        method: "DELETE",
    });

export const clearCart = () =>
    cartRequest("", {
        method: "DELETE",
    });