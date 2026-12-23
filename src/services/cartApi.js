const API_URL = import.meta.env.VITE_API_URL;

// Generate new tokens using refresh token
const refreshAccessToken = async () => {
    const refreshToken = localStorage.getItem("refreshToken");

    if (!refreshToken) {
        throw new Error("Refresh token not found");
    }

    const response = await fetch(`${API_URL}/users/refresh`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ refreshToken }),
    });

    const data = await response.json();
    console.log(data);

    if (!response.ok) {
        throw new Error(data.message || "Session expired");
    }

    // Save newly generated tokens
    localStorage.setItem("accessToken", data.access_token);
    localStorage.setItem("refreshToken", data.refresh_token);

    return data.access_token;
};

// Common API request function
const cartRequest = async (endpoint, options = {}, retry = true) => {
    const token = localStorage.getItem("accessToken");

    const response = await fetch(`${API_URL}/cart${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
            Authorization: `Bearer ${token}`,
        },
    });

    // If access token expires, refresh it
    if (response.status === 401 && retry) {
        try {
            const newAccessToken = await refreshAccessToken();

            // Retry original request with new token
            return cartRequest(
                endpoint,
                {
                    ...options,
                    headers: {
                        ...options.headers,
                        Authorization: `Bearer ${newAccessToken}`,
                    },
                },
                false
            );

        } catch (error) {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("user");

            window.location.href = "/login";

            throw error;
        }
    }

    const text = await response.text();
    const data = text ? JSON.parse(text) : {};

    if (!response.ok) {
        const error = new Error(
            data.message || "Cart request failed!"
        )

        error.status = response.status;
        throw error;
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