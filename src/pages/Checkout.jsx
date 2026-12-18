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
        <div>Checkout</div>
    )
}

export default Checkout