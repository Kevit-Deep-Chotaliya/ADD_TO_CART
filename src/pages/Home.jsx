import { Products } from "../data/Products";
import { ProductCard } from "../components/ProductCard";
import { useState } from "react";

const Home = () => {
    const [search, setSearch] = useState("");

    const filteredProducts = Products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <div className="w-full max-w-xl mx-auto my-8 px-4">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search products..."
                    className="w-full border border-gray-300 rounded-xl px-5 py-3 outline-none focus:border-lime-500 focus:ring-2 focus:ring-lime-200"
                />
            </div>

            <div className="w-full xl:w-10/12 mx-auto my-16 px-4">
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                item={product}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-500 py-10">
                        No Products Found!!
                    </p>
                )}
            </div>
        </>
    );
};

export default Home;