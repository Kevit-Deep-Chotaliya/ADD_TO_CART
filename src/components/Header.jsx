import { useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext";


const Header = () => {

    const navigate = useNavigate();
    const { state } = useCart();

    const totalItems = state.cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className="w-full bg-lime-200">
            <div className="mx-auto flex h-22 w-full items-center justify-between px-2 xl:w-5/6">
                <h2 className="text-2xl font-bold xl:text-3xl">MegaStore</h2>

                <div
                    className="relative inline-flex cursor-pointer items-center justify-center"
                    onClick={() => navigate("/cart")}
                >
                    <i className="bx bx-cart rounded-full p-2 text-3xl text-lime-950 transition-colors duration-200 hover:bg-lime-300 hover:text-lime-700 xl:text-4xl"></i>
                    {totalItems > 0 && (
                        <span className="pointer-events-none absolute top-0 right-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-lime-700 px-1 text-xs font-bold text-white">
                            {totalItems}
                        </span>
                    )}
                </div>
            </div>
        </header>
    )
}

export default Header