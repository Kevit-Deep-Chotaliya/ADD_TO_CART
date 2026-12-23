const API_URL = import.meta.env.VITE_API_URL;

export const getProducts = async (page = 1, limit = 10) => {
    const token = localStorage.getItem("accessToken");

    const response = await fetch(
        `${API_URL}/products?page=${page}&limit=${limit}`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        }
    );

    if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.status}`);
    }

    return response.json();
};