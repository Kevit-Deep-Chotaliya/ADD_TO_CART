import { useCart } from "../context/CartContext";
import formatPrice from "../utils/formatPrice";
import { getProductImage } from "../utils/productImages";

export default function CartItem({ item }) {

    const { updateQuantity, removeItem } = useCart();

    return (
        <div className="rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 shadow-md dark:shadow-black/20 transition-all duration-300 hover:shadow-lg">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="h-28 w-full shrink-0 overflow-hidden rounded-lg bg-gray-50 dark:bg-gray-700 sm:w-28">
                    <img
                        src={getProductImage(item.img)}
                        alt={item.name}
                        className="w-24 h-24 object-contain"
                    />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-3">
                        <h2 className="truncate text-base font-bold text-gray-900 dark:text-white" title={item.name}>
                            {item.name}
                        </h2>
                        <i
                            className="bx bx-trash cursor-pointer text-xl text-gray-400 dark:text-gray-500 transition-colors hover:text-red-500 dark:hover:text-red-400"
                            onClick={() => removeItem(item.cartItemId)}
                        ></i>
                    </div>

                    <div className="flex gap-2 text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Size:</span>
                        <span className="font-medium text-gray-800 dark:text-gray-200">{item.size}</span>
                    </div>

                    <div className="flex gap-2 text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Color:</span>
                        <span className="font-medium text-gray-800 dark:text-gray-200">{item.color}</span>
                    </div>

                    <div className="mt-1 flex items-center justify-between">
                        <h1 className="text-lg font-bold text-lime-700 dark:text-lime-400">${formatPrice(item.price)}</h1>
                        <div className="flex items-center gap-3 rounded-full bg-lime-100 dark:bg-gray-700 px-3 py-1 text-lime-950 dark:text-lime-300">
                            <i
                                className="bx bx-minus cursor-pointer text-lg transition-colors hover:text-lime-700"
                                onClick={() => updateQuantity(
                                    item.cartItemId,
                                    item.quantity - 1
                                )}
                            ></i>
                            <span className="min-w-4 text-center text-sm font-semibold text-gray-900 dark:text-white">
                                {item.quantity}
                            </span>
                            <i
                                className="bx bx-plus cursor-pointer text-lg transition-colors hover:text-lime-700"
                                onClick={() => updateQuantity(
                                    item.cartItemId,
                                    item.quantity + 1
                                )}
                            ></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}