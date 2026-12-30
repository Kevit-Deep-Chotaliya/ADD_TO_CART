const API_URL = import.meta.env.VITE_API_URL;

//Refresh access token when it expires
const refreshAccessToken = async () => {
    const refreshToken = localStorage.getItem("refreshToken");

    if (!refreshToken) {
        throw new Error("Refresh token not found");
    }

    const response = await fetch(`${API_URL}/users/refresh`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ refreshToken })
    })

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Session expired")
    };

    localStorage.setItem("accessToken", data.access_token);
    localStorage.setItem("refreshToken", data.refresh_token);

    return data.access_token;
}

//Common wishlist API request
const wishlistRequest = async (endpoint, options = {}, retry = true) => {
    const token = localStorage.getItem("accessToken");

    const response = await fetch(`${API_URL}/Wishlist/${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
    });

    //Refresh token if access token has expired
    if (response.status === 401 && retry) {
        try {
            const newAccessToken = await refreshAccessToken();

            return wishlistRequest(endpoint, {
                ...options,
                headers: {
                    ...options.headers,
                    Authorization: `Bearer ${newAccessToken}`
                },

            },
                false
            )
        } catch(error) {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("user");

            window.location.href("/login");

            throw error;
        }
    }

    const text = await response.text();
    const data = text ? JSON.parse(text) : {};

    if (!response.ok) {
        const error = new Error(data.message || "Wishlist request failed!");
        error.status = response.status;
        throw error;
    }
    return data;
};

//Get complete wishlist
export const getWishlist = () => {
    return wishlistRequest("");
}

//Get only saved ProductIds
export const getWishlistIds = () => {
    return wishlistRequest("ids");
}

//Add product to wishlist
export const addToWishlist = (productId) => {
    return wishlistRequest(`${productId}`, {
        method: "POST"
    });
}

//Remove product from wishlist
export const removeFromWishlist = (productId) => {
    return wishlistRequest(`${productId}`, {
        method: "DELETE"
    });
}

//Clear entire wishlist
export const clearWishlist = () => {
    return wishlistRequest("clear", {
        method: "DELETE"
    });
}