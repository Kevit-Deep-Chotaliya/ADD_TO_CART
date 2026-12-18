import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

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
        <div className="rounded-xl bg-white p-6 shadow-md">
            <h1 className="text-xl font-bold text-gray-900">Order Summary</h1>

            <div className="mt-5 space-y-3 border-b border-gray-200 pb-4 text-sm">
                <div className="flex items-center justify-between">
                    <p className="text-gray-500">SubTotal</p>
                    <p className="font-medium text-gray-900">${subTotal}</p>
                </div>

                <div className="flex items-center justify-between">
                    <p className="text-gray-500">Total Items</p>
                    <p className="font-medium text-gray-900">{totalItems}</p>
                </div>

                <div className="flex items-center justify-between">
                    <p className="text-gray-500">Discount (-20%)</p>
                    <p className="font-medium text-red-500">-${discount.toFixed(2)}</p>
                </div>

                <div className="flex items-center justify-between">
                    <p className="text-gray-500">Delivery Fee</p>
                    <p className="font-medium text-gray-900">${deliveryFee}</p>
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
                <p className="text-base font-bold text-gray-900">Total</p>
                <p className="text-xl font-bold text-lime-700">${Total.toFixed(2)}</p>
            </div>

            <button
                className="mt-6 w-full cursor-pointer rounded-lg bg-lime-200 py-2.5 text-sm font-semibold text-lime-950 transition-colors duration-200 hover:bg-lime-300 active:bg-lime-400"
                onClick={() => navigate("/checkout")}
            >
                Go to Checkout
            </button>
        </div>
    )
}