import { ProductCard } from "../components/ProductCard";
import { getProducts } from "../services/productApi";
import { getCategories } from "../services/categoryApi";
import { AlertCircle, RefreshCw, PackageOpen, SearchX } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { useSearchParams } from "react-router-dom";

const Home = () => {
    const [search, setSearch] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [searchParams, setSearchParams] = useSearchParams();

    const [selectedCategory, setSelectedCategory] = useState(
        searchParams.get("category") || ""
    );

    // Sync selected category with URL
    useEffect(() => {
        setSelectedCategory(
            searchParams.get("category") || ""
        );
    }, [searchParams]);

    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const [loading, setLoading] = useState(false);
    const [categoryLoading, setCategoryLoading] = useState(false);

    const [error, setError] = useState("");
    const [categoryError, setCategoryError] = useState("");

    const observerRef = useRef(null);
    const loadingRef = useRef(false);

    // Identifies the latest product request
    const requestIdRef = useRef(0);

    // Stores the page that failed, for retry
    const failedPageRef = useRef(1);


    // Fetch categories
    const loadCategories = useCallback(async () => {
        setCategoryLoading(true);
        setCategoryError("");

        try {
            const data = await getCategories();
            setCategories(data);
        } catch (err) {
            console.error("Category fetching error:", err);
            setCategoryError("Unable to load categories.");
        } finally {
            setCategoryLoading(false);
        }
    }, []);

    useEffect(() => {
        loadCategories();
    }, [loadCategories]);


    // Fetch products
    const loadProducts = useCallback(async (
        pageNumber,
        categorySlug = selectedCategory
    ) => {
        // Prevent duplicate pagination requests
        if (pageNumber > 1 && loadingRef.current) return;

        // A new first-page request invalidates previous requests
        const requestId =
            pageNumber === 1
                ? ++requestIdRef.current
                : requestIdRef.current;

        loadingRef.current = true;
        setLoading(true);
        setError("");

        failedPageRef.current = pageNumber;

        try {
            const data = await getProducts(
                pageNumber,
                10,
                categorySlug
            );

            // Ignore responses from outdated requests
            if (requestId !== requestIdRef.current) return;

            setProducts((previousProducts) =>
                pageNumber === 1
                    ? data.products
                    : [...previousProducts, ...data.products]
            );

            setPage(pageNumber);
            setHasMore(data.hasMore);

        } catch (err) {
            if (requestId !== requestIdRef.current) return;

            console.error("Product fetching error:", err);
            setError("Unable to load products. Please try again.");

        } finally {
            if (requestId === requestIdRef.current) {
                loadingRef.current = false;
                setLoading(false);
            }
        }
    }, [selectedCategory]);

    // Load first page whenever category changes
    useEffect(() => {
        setProducts([]);
        setPage(1);
        setHasMore(true);

        loadProducts(1, selectedCategory);
    }, [selectedCategory, loadProducts]);

    // Infinite scroll observer
    useEffect(() => {
        const target = observerRef.current;

        if (!target || !hasMore || loading || error) return;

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

    }, [page, hasMore, loading, error, loadProducts]);

    // Search through currently loaded products
    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    //Get autocomplete suggestions
    const suggestions = search.trim()
        ? products.filter((product) =>
            product.name.toLowerCase().includes(search.trim().toLowerCase())
        )
            .slice(0, 5)
        : [];

    //Handle suggestion selection
    const handleSuggestionClick = (product) => {
        setSearch(product.name);
        setShowSuggestions(false);
        setActiveIndex(-1);
    }

    const handleKeyDown = (e) => {
        if (!showSuggestions || suggestions.length === 0) {
            if (e.key === 'ArrowDown' && search.trim()) {
                setShowSuggestions(true);
            }
            return;
        }

        if (e.key === 'ArrowDown') {
            e.preventDefault();

            setActiveIndex((prevIndex) =>
                prevIndex < suggestions.length - 1
                    ? prevIndex + 1
                    : 0
            );
        }

        else if (e.key === 'ArrowUp') {
            e.preventDefault();

            setActiveIndex((prevIndex) =>
                prevIndex > 0
                    ? prevIndex - 1
                    : suggestions.length - 1
            );
        }

        else if (e.key === "Enter") {
            e.preventDefault();

            if (activeIndex >= 0) {
                handleSuggestionClick(suggestions[activeIndex]);
            }
        }

        else if (e.key === "Escape") {
            setShowSuggestions(false);
            setActiveIndex(-1);
        }
    }

    // Handle category change
    const handleCategoryChange = (e) => {
        const categorySlug = e.target.value;

        setSelectedCategory(categorySlug);

        if (categorySlug) {
            setSearchParams({ category: categorySlug });
        } else {
            setSearchParams({});
        }
    };

    return (
        <>
            {/* Search and Category Filter */}
            <div className="w-full max-w-7xl mx-auto my-8 px-6">

                <div className="flex items-center justify-center gap-6">

                    {/* Search Bar - Center
                    <div className="flex-1 max-w-xl">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search products..."
                            className="w-full border border-gray-300 rounded-xl px-5 py-3 outline-none focus:border-lime-500 focus:ring-2 focus:ring-lime-200"
                        />
                    </div> */}

                    {/* Search Bar With AutoComplete */}
                    <div className="flex-1 max-w-xl relative">

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value)
                                setShowSuggestions(true);
                                setActiveIndex(-1)
                            }}
                            onFocus={() => setShowSuggestions(true)}
                            onBlur={() => {
                                setTimeout(() => setShowSuggestions(false), 150);
                            }}
                            onKeyDown={handleKeyDown}
                            placeholder="Search Products..."
                            className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 rounded-xl px-5 py-3 outline-none focus:border-lime-500 focus:ring-2 focus:ring-lime-200 dark:focus:ring-lime-900"
                        />

                        {/* suggestions dropdown */}
                        {showSuggestions && search.trim() && (
                            <div className="absolute top-full left-0 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg z-50 overflow-hidden">

                                {suggestions.length > 0 ? (
                                    suggestions.map((product, index) => (
                                        <button
                                            key={product.id}
                                            type="button"
                                            onMouseEnter={() => setActiveIndex(index)}
                                            onMouseDown={(e) => e.preventDefault()}
                                            onClick={() => handleSuggestionClick(product)}
                                            className={`w-full text-left px-5 py-3 transition-colors ${activeIndex === index
                                                ? "bg-lime-100 dark:bg-gray-700"
                                                : "hover:bg-lime-50 dark:hover:bg-gray-700"
                                                }`}
                                        >
                                            <p className="text-gray-800 dark:text-gray-100 font-medium">
                                                {product.name}
                                            </p>
                                        </button>
                                    ))
                                ) : (
                                    <p className="px-5 py-4 text-sm text-gray-500 dark:text-gray-400">
                                        No matching products found.
                                    </p>
                                )}
                            </div>
                        )}

                    </div>

                    {/* Category Dropdown - Right */}
                    <div className="w-52 shrink-0">
                        <select
                            value={selectedCategory}
                            onChange={handleCategoryChange}
                            disabled={categoryLoading}
                            className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-xl px-4 py-3 outline-none focus:border-lime-500 focus:ring-2 focus:ring-lime-200 cursor-pointer"
                        >
                            <option value="">All Categories</option>

                            {categories.map((category) => (
                                <option key={category.id} value={category.slug}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                </div>


                {categoryError && (
                    <div className="flex items-center justify-between gap-3 mt-3 px-4 py-3 rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30">

                        <div className="flex items-center gap-2">
                            <AlertCircle
                                size={18}
                                className="text-red-500 shrink-0"
                            />

                            <p className="text-sm text-red-600 dark:text-red-400">
                                Unable to load categories. You can still browse products.
                            </p>
                        </div>

                        <button
                            onClick={loadCategories}
                            disabled={categoryLoading}
                            className="flex items-center gap-1 text-sm font-medium text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 disabled:opacity-50 shrink-0"
                        >
                            <RefreshCw
                                size={14}
                                className={categoryLoading ? "animate-spin" : ""}
                            />
                            Retry
                        </button>

                    </div>
                )}

            </div>

            {/* Products */}
            <div className="w-full xl:w-10/12 mx-auto my-10 px-4">

                {/* Initial Product API Error */}
                {error && products.length === 0 && failedPageRef.current === 1 ? (

                    <div className="min-h-[400px] flex items-center justify-center">

                        <div className="max-w-md w-full flex flex-col items-center text-center px-4 py-10">

                            <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-500/10 flex items-center justify-center mb-5">
                                <AlertCircle
                                    size={32}
                                    className="text-red-500 dark:text-red-400"
                                />
                            </div>

                            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                Oops! Something went wrong
                            </h2>

                            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base mb-6">
                                Unable to load products. Please check your
                                internet connection and try again.
                            </p>

                            <button
                                onClick={() => loadProducts(failedPageRef.current)}
                                disabled={loading}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-lime-500 hover:bg-lime-600 text-white font-medium rounded-lg transition disabled:opacity-50"
                            >
                                <RefreshCw
                                    size={18}
                                    className={loading ? "animate-spin" : ""}
                                />
                                Try Again
                            </button>

                        </div>

                    </div>

                ) : (
                    <>
                        {/* Loading State */}
                        {loading && products.length === 0 && (
                            <div className="min-h-[300px] flex flex-col items-center justify-center gap-3">

                                <RefreshCw
                                    size={30}
                                    className="animate-spin text-lime-500"
                                />

                                <p className="text-gray-500 dark:text-gray-400">
                                    Loading products...
                                </p>

                            </div>
                        )}

                        {/* Products Grid */}
                        {filteredProducts.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">

                                {filteredProducts.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        item={product}
                                    />
                                ))}

                            </div>
                        )}

                        {/* Empty State */}
                        {!loading && !error && filteredProducts.length === 0 && (

                            <div className="min-h-[300px] flex items-center justify-center">

                                <div className="flex flex-col items-center text-center py-10">

                                    <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">

                                        {search.trim() ? (
                                            <SearchX
                                                size={30}
                                                className="text-gray-400 dark:text-gray-500"
                                            />
                                        ) : (
                                            <PackageOpen
                                                size={30}
                                                className="text-gray-400 dark:text-gray-500"
                                            />
                                        )}

                                    </div>

                                    <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">

                                        {search.trim()
                                            ? "No Matching Products Found"
                                            : selectedCategory
                                                ? "No Products in This Category"
                                                : "No Products Available"}

                                    </h2>

                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {search.trim()
                                            ? "Try searching with a different product name."
                                            : selectedCategory
                                                ? "Try selecting another category."
                                                : "There are currently no products to display."}
                                    </p>

                                </div>

                            </div>

                        )}

                        {/* Pagination Loading */}
                        {loading && products.length > 0 && (
                            <div className="flex items-center justify-center gap-2 py-8">

                                <RefreshCw
                                    size={18}
                                    className="animate-spin text-lime-500"
                                />

                                <p className="text-gray-500 dark:text-gray-400">
                                    Loading more products...
                                </p>

                            </div>
                        )}

                        {/* Pagination Error */}
                        {error && products.length > 0 && (

                            <div className="flex flex-col items-center text-center my-8 p-5 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/20">

                                <AlertCircle
                                    size={26}
                                    className="text-red-500 dark:text-red-400 mb-2"
                                />

                                <p className="text-red-600 dark:text-red-400 mb-3 text-sm">
                                    Unable to load more products. Your existing products are still available.
                                </p>

                                <button
                                    onClick={() => loadProducts(failedPageRef.current)}
                                    disabled={loading}
                                    className="inline-flex items-center gap-2 px-5 py-2 bg-lime-500 hover:bg-lime-600 text-white rounded-lg transition disabled:opacity-50"
                                >
                                    <RefreshCw size={16} />
                                    Retry Loading
                                </button>

                            </div>

                        )}

                        {/* Infinite Scroll Trigger */}
                        {hasMore && !error && (
                            <div
                                ref={observerRef}
                                className="h-10"
                            />
                        )}

                        {/* End Message */}
                        {!hasMore && products.length > 0 && !search.trim() && !error && (
                            <p className="text-center text-gray-400 dark:text-gray-500 py-8">
                                You have reached the end of the products.
                            </p>
                        )}

                    </>
                )}

            </div>

        </>
    );
};

export default Home;
