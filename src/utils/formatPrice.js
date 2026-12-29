const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: 2,
    }).format(Number(price) || 0);
};

export default formatPrice;