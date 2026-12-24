const API_URL = import.meta.env.VITE_API_URL;

export const getProducts = async (
    page = 1,
    limit = 10,
    category = ""
) => {
    const token = localStorage.getItem("accessToken");

    const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
    });

    if (category) {
        params.append("category", category);
    }

    const response = await fetch(
        `${API_URL}/products?${params.toString()}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }

    return response.json();
};