import { useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import { useCart } from "../context/CartContext";

export default function Cart() {

    const navigate = useNavigate();
    const { state, clearUserCart, isCartLoading, Error } = useCart();
    const { cartItems } = state;

    if (isCartLoading) {
        return <p className="my-20 text-center text-gray-600 dark:text-gray-300">Loading cart...</p>;
    }

    if (cartItems.length === 0) {
        return (
            <div className="mx-auto my-20 flex w-full max-w-md flex-col items-center justify-center rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-6 py-12 text-center shadow-lg transition-colors">
                <i className="bx bx-cart mb-4 text-6xl text-lime-700 dark:text-lime-300"></i>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Your Megastore cart is empty.</h1>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Looks like you haven&apos;t added anything yet.</p>
                <button
                    onClick={() => navigate("/")}
                    className="mt-6 cursor-pointer rounded-lg bg-lime-200 px-6 py-2.5 text-sm font-semibold text-lime-950 transition-colors duration-200 hover:bg-lime-300 active:bg-lime-400"
                >
                    Go to Home
                </button>
            </div>
        )
    }

    return (
        <div className="mx-auto my-10 w-full px-4 xl:w-5/6">
            <div>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <h1
                        onClick={() => navigate("/")}
                        className="cursor-pointer transition-colors hover:text-lime-700"
                    >
                        Home &gt;
                    </h1>
                    <h2 className="font-medium text-gray-900 dark:text-white">Cart</h2>
                </div>

                <h1 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
                    YOUR CART
                </h1>

                {Error && (
                    <div className="mt-3 rounded-lg border border-red-200 dark:border-red-900 dark:bg-red-950/40 bg-red-50 p-3 text-red-700 dark:text-red-300">

                        <p className="flex items-center gap-2 text-sm font-bold">
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                                !
                            </span>
                            Too Many Requests!
                        </p>

                        <hr className="my-2 border-red-200 dark:border-red-800" />

                        <p className="text-xs leading-relaxed">
                            {Error}
                        </p>

                    </div>
                )}
            </div>

            <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start">
                <div className="flex-1 space-y-4">
                    {cartItems.map((item) => {
                        return <CartItem key={item.id} item={item} />
                    })}

                    <div className="flex justify-end">
                        <button
                            onClick={clearUserCart}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-red-200 dark:border-red-800 bg-white dark:bg-gray-800 px-4 py-2 text-sm font-semibold text-red-600 dark:text-red-400 shadow-sm transition-colors duration-200 hover:border-red-300 dark:hover:border-red-700 hover:bg-red-50 dark:hover:bg-red-950/40 active:bg-red-100 dark:active:bg-red-950"
                        >
                            <i className="bx bx-trash text-base"></i>
                            Clear Cart
                        </button>
                    </div>
                </div>

                <div className="w-full lg:sticky lg:top-6 lg:w-96">
                    <CartSummary />
                </div>
            </div>
        </div>
    )
}
