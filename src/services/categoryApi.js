const API_URL = import.meta.env.VITE_API_URL;

export const getCategories = async () => {

    const token = localStorage.getItem("accessToken");

    const response = await fetch( `${API_URL}/categories` , {
        headers: {
            Authorization: `Bearer ${token}`
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fecth categories");
    }

    return response.json();
}