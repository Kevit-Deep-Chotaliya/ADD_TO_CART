import { useCart } from "../context/CartContext";

export const ProductCard = ({ item }) => {

    const { addProduct } = useCart();

    const handleAddToCart = async () => {
        try {
            await addProduct(item.id);
        } catch (error) {
            console.error("Unable to add product:", error.message);
        }
    };

    return (
        <div className="flex w-full flex-col justify-between rounded-xl bg-white py-4 shadow-md transition-shadow duration-300 hover:shadow-lg sm:w-72 xl:h-[30.75rem]">
            <div>
                <div className="group h-56 w-full overflow-hidden">
                    <img
                        src={item.img}
                        alt={item.name}
                        className="h-full w-full object-contain p-2 transition-transform duration-300 ease-in-out group-hover:scale-110"
                    />
                </div>
                <div className="mt-6 space-y-2 px-4">
                    <h2 className="truncate text-[15px] font-bold text-gray-900" title={item.name}>
                        {item.name}
                    </h2>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Size:</span>
                        <span className="font-medium text-gray-800">{item.size}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Color:</span>
                        <span className="font-medium text-gray-800">{item.color}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Price:</span>
                        <span className="font-semibold text-lime-700">${item.price}</span>
                    </div>
                </div>
            </div>

            <div className="mt-4 px-4">
                <button
                    className="w-full cursor-pointer rounded-lg bg-lime-200 py-2 text-sm font-semibold text-lime-950 transition-colors duration-200 hover:bg-lime-300 active:bg-lime-400"
                    onClick={handleAddToCart}>
                    Add to Cart
                </button>
            </div>
        </div>
    )
}



