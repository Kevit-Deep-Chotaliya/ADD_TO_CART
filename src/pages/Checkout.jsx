import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from '../context/CartContext';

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

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const subTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const discount = subTotal * 0.2;
    const deliveryFee = 15;

    const Total = subTotal - discount + deliveryFee;

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("checkout details", form);
        console.log("Order Total", Total);

        alert("Checkout details submitted successfully!!");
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
                <p className="text-gray-500 mb-8">
                    Home / Cart / Checkout
                </p>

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
                                    required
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
                                    onChange={handleChange}
                                    required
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

                </form>
            </div>
        </div>
    )
}

export default Checkout