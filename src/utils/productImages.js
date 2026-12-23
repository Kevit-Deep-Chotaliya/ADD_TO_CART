const images = import.meta.glob(
    "../assets/images/*",
    {
        eager: true,
        query: "?url",
        import: "default",
    }
);

export const getProductImage = (imageName) => {
    const imagePath = `../assets/images/${imageName}`;

    return images[imagePath] || "";
};