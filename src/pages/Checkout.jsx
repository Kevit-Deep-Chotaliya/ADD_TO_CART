import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from '../context/CartContext';
import { toast, ToastContainer, Bounce } from "react-toastify";

const Checkout = () => {

    const navigate = useNavigate();
    const { state } = useCart();

    const user = JSON.parse(localStorage.getItem("user") || ("{}"));

    const [form, setForm] = useState({
        fullName: user.name || "",
        email: user.email || "",
        phone: "",
        address: "",
        city: "",
        state: "",
        postalcode: "",
        paymentMethod: "COD",
    })

    const cartItems = state.cartItems;

    const subTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const discount = subTotal * 0.2;
    const deliveryFee = 15;

    const Total = subTotal - discount + deliveryFee;

    const handleChange = (e) => {

        const { name, value } = e.target;

        if (name === 'phone' || name === 'postalcode') {
            if (!/^\d*$/.test(value)) return;
        }

        if (name === 'city' || name === 'state') {
            if (!/^[A-Za-z ]*$/.test(value)) return;
        }

        setForm({
            ...form,
            [name]: [value]
        })
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("checkout details", form);
        console.log("Order Total", Total);

        toast.success('Checkout details submmitted successfully!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,
        });
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold mb-4">
                    Your cart is empty!
                </h2>

                <button
                    onClick={() => navigate("/")}
                    className="bg-lime-300 px-6 py-2 rounded-lg font-semibold"
                >
                    Continue Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-2">
                    Checkout
                </h1>

                <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 px-1 py-2">
                    <h1
                        onClick={() => navigate("/")}
                        className="cursor-pointer transition-colors hover:text-lime-700"
                    >
                        Home &gt;
                    </h1>

                    <h1
                        onClick={() => navigate("/cart")}
                        className="cursor-pointer transition-colors hover:text-lime-700"
                    >
                        Cart &gt;
                    </h1>

                    <h2 className="font-medium text-gray-900">
                        Checkout
                    </h2>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Shipping Information */}
                    <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-xl font-bold mb-6">
                            Shipping Information
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block mb-2 font-medium">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="fullName"
                                    value={form.fullName}
                                    onChange={handleChange}
                                    minLength={3}
                                    pattern="[A-Za-z ]+"
                                    required
                                    title="Name must contain at least 3 letters"
                                    placeholder="Enter Your Name"
                                    className="w-full border rounded-lg p-3 outline-none focus:border-lime-500"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    title="Please enter a valid email address"
                                    placeholder="Enter Your Email"
                                    className="w-full border rounded-lg p-3 outline-none focus:border-lime-500"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block mb-2 font-medium">
                                    Phone Number
                                </label>

                                <input
                                    type="text"
                                    name="phone"
                                    value={form.phone}
                                    pattern="[0-9]{10}"
                                    maxLength={10}
                                    title="Phone number must contain exactly 10 digits."
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter Your Phone Number"
                                    className="w-full border rounded-lg p-3 outline-none focus:border-lime-500"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block mb-2 font-medium">
                                    Complete Address
                                </label>

                                <textarea
                                    type="text"
                                    name="address"
                                    value={form.address}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter Your Full Address"
                                    className="w-full border rounded-lg p-3 outline-none focus:border-lime-500"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    City
                                </label>

                                <input
                                    type="text"
                                    name="city"
                                    value={form.city}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter Your City"
                                    className="w-full border rounded-lg p-3 outline-none focus:border-lime-500"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    State
                                </label>

                                <input
                                    type="text"
                                    name="state"
                                    value={form.state}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter Your State"
                                    className="w-full border rounded-lg p-3 outline-none focus:border-lime-500"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    Postal Code
                                </label>

                                <input
                                    type="text"
                                    name="postalcode"
                                    value={form.postalcode}
                                    pattern="[0-9]{6}"
                                    maxLength={6}
                                    onChange={handleChange}
                                    required
                                    title="Postal code must contain exactly 6 digits."
                                    placeholder="Enter Your City"
                                    className="w-full border rounded-lg p-3 outline-none focus:border-lime-500"
                                />
                            </div>
                        </div>

                        {/* Payment Method */}

                        <h2 className="text-xl font-bold mt-8 mb-4">
                            Payment Method
                        </h2>

                        <label className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer">
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="COD"
                                checked={form.paymentMethod === "COD"}
                                onChange={handleChange}
                            />

                            <span className="font-medium">
                                Cash on Delivery
                            </span>
                        </label>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-white p-6 rounded-xl shadow-sm h-fit">
                        <h2 className="text-xl font-bold mb-6">
                            Order Summary
                        </h2>

                        <div className="space-y-4">
                            {cartItems.map((item) => (
                                <div
                                    key={item.cartItemId || item.id}
                                    className="flex justify-between gap-3 text-sm"
                                >

                                    <span className="text-gray-600">
                                        {item.name} x {item.quantity}
                                    </span>

                                    <span className="font-medium">
                                        ₹{(item.price * item.quantity).toFixed(2)}
                                    </span>

                                </div>
                            ))}

                            <hr />

                            <div className="flex justify-between">
                                <span>SubTotal</span>
                                <span>₹{subTotal.toFixed(2)}</span>
                            </div>

                            <div className="flex justify-between text-red-500">
                                <span>Discount (20%)</span>
                                <span>-₹{discount.toFixed(2)}</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Delivery Fee</span>
                                <span>₹{deliveryFee}</span>
                            </div>

                            <hr />

                            <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span className="text-green-700">
                                    ₹{Total.toFixed(2)}
                                </span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-lime-300 hover:bg-lime-400 py-3 rounded-lg font-bold mt-6 transition"
                        >
                            Place Order
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/cart")}
                            className="w-full border border-gray-300 py-3 rounded-lg font-semibold mt-3 hover:bg-gray-50"
                        >
                            Back to Cart
                        </button>
                    </div>
                </form>
            </div>

            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
        </div>
    )
}

export default Checkout