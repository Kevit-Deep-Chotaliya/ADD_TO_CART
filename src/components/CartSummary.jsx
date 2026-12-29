import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import formatPrice from "../utils/formatPrice";

export default function CartSummary() {

    const { state } = useCart();
    const { cartItems } = state;
    const navigate = useNavigate();

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const subTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const discount = subTotal * 0.2;
    const deliveryFee = 15;

    const Total = subTotal - discount + deliveryFee;

    return (
        <div className="rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 shadow-md dark:shadow-black/20 transition-colors duration-300">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Order Summary
            </h1>

            <div className="mt-5 space-y-3 border-b border-gray-200 dark:border-gray-700 pb-4 text-sm">
                <div className="flex items-center justify-between">
                    <p className="text-gray-500 dark:text-gray-400">SubTotal</p>
                    <p className="flex font-medium text-gray-900 dark:text-gray-200">₹{formatPrice(subTotal)}</p>
                </div>

                <div className="flex items-center justify-between">
                    <p className="text-gray-500 dark:text-gray-400">Total Items</p>
                    <p className="font-medium text-gray-900 dark:text-gray-200">{totalItems}</p>
                </div>

                <div className="flex items-center justify-between">
                    <p className="text-gray-500 dark:text-gray-400">Discount (-20%)</p>
                    <p className="font-medium text-red-500 dark:text-red-400">-₹{formatPrice(discount.toFixed(2))}</p>
                </div>

                <div className="flex items-center justify-between">
                    <p className="text-gray-500 dark:text-gray-400">Delivery Fee</p>
                    <p className="font-medium text-gray-900 dark:text-gray-200">₹{formatPrice(deliveryFee)}</p>
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
                <p className="text-xl font-bold text-lime-700 dark:text-lime-400">
                    ₹{formatPrice(Total.toFixed(2))}
                </p>
                <p className="text-xl font-bold text-lime-700 dark:text-gray-200">₹{formatPrice(Total.toFixed(2))}</p>
            </div>

            <button
                className="mt-6 w-full cursor-pointer rounded-lg bg-lime-200 dark:bg-lime-500 py-2.5 text-sm font-semibold text-lime-950 dark:text-gray-950 transition-colors duration-200 hover:bg-lime-300 dark:hover:bg-lime-400 active:bg-lime-400"
                onClick={() => navigate("/checkout")}
            >
                Go to Checkout
            </button>
        </div>
    )
}