import { ProductCard } from "../components/ProductCard";
import { getProducts } from "../services/productApi";
import { useState, useEffect, useRef, useCallback } from "react";

const Home = () => {
    const [search, setSearch] = useState("");
    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const observerRef = useRef(null);
    const loadingRef = useRef(false);

    const loadProducts = useCallback(async (pageNumber) => {
        if (loadingRef.current) return;

        loadingRef.current = true;
        setLoading(true);
        setError("");

        try {
            const data = await getProducts(pageNumber, 10);

            setProducts((previousProducts) =>
                pageNumber === 1
                    ? data.products
                    : [...previousProducts, ...data.products]
            );

            setPage(pageNumber);
            setHasMore(data.hasMore);
        } catch (err) {
            console.error("Product fetching error:", err);
            setError("Unable to load products. Please try again.");
        } finally {
            loadingRef.current = false;
            setLoading(false);
        }
    }, []);

    // Fetch first page when component loads
    useEffect(() => {
        loadProducts(1);
    }, [loadProducts]);

    // Infinite scroll observer
    useEffect(() => {
        const target = observerRef.current;

        if (!target || !hasMore) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (
                    entries[0].isIntersecting &&
                    !loadingRef.current &&
                    hasMore
                ) {
                    loadProducts(page + 1);
                }
            },
            {
                root: null,
                rootMargin: "200px",
                threshold: 0,
            }
        );

        observer.observe(target);

        return () => observer.disconnect();
    }, [page, hasMore, loadProducts]);

    // Search through loaded products
    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            {/* Search */}
            <div className="w-full max-w-xl mx-auto my-8 px-4">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search products..."
                    className="w-full border border-gray-300 rounded-xl px-5 py-3 outline-none focus:border-lime-500 focus:ring-2 focus:ring-lime-200"
                />
            </div>

            {/* Products */}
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
                    !loading && (
                        <p className="text-center text-gray-500 py-10">
                            {products.length === 0
                                ? "No Products Available!"
                                : "No Products Found!!"}
                        </p>
                    )
                )}

                {/* Loading indicator */}
                {loading && (
                    <p className="text-center text-gray-500 py-8">
                        Loading products...
                    </p>
                )}

                {/* Error message */}
                {error && (
                    <div className="text-center py-6">
                        <p className="text-red-500 mb-3">{error}</p>
                        <button
                            onClick={() => loadProducts(page + 1)}
                            disabled={loading}
                            className="bg-lime-500 text-white px-5 py-2 rounded-lg"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Infinite scroll trigger */}
                {hasMore && !error && (
                    <div
                        ref={observerRef}
                        className="h-10"
                    />
                )}

                {/* End message */}
                {!hasMore && products.length > 0 && !search.trim() && (
                    <p className="text-center text-gray-400 py-8">
                        You have reached the end of the products.
                    </p>
                )}
            </div>
        </>
    );
};

export default Home;