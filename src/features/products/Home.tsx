import { useEffect, useTransition } from "react";
import { useProducts } from "./useProducts";
import ProductCard from "./ProductCard";
import { PRODUCTS_PER_PAGE } from "@/utils/constants";

const Home = () => {
  const {
    products,
    categories,
    selectedCategory,
    currentPage,
    totalProducts,
    status,
    categoriesStatus,
    fetchProducts,
    fetchCategories,
    filterByCategory,
    changePage,
  } = useProducts();

  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (status === "idle") {
      fetchProducts(1);
    }
    if (categoriesStatus === "idle") {
      fetchCategories();
    }
  }, [fetchProducts, fetchCategories, status, categoriesStatus]);

  const handleCategoryChange = (category: string) => {
    startTransition(() => {
      filterByCategory(category === "all" ? null : category);
    });
  };

  const totalPages = Math.ceil(totalProducts / PRODUCTS_PER_PAGE);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Products</h1>
          <p className="text-gray-600">Discover our amazing collection</p>
        </div>

        <div className="mb-6">
          <label
            htmlFor="category"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Filter by Category
          </label>
          <select
            id="category"
            value={selectedCategory || "all"}
            onChange={(e) => handleCategoryChange(e.target.value)}
            disabled={categoriesStatus === "loading" || isPending}
            className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition disabled:opacity-50"
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
          {isPending && (
            <p className="mt-2 text-sm text-gray-500">Updating products...</p>
          )}
        </div>

        {status === "loading" && (
          <div className="flex justify-center items-center py-20">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-600">Loading products...</p>
            </div>
          </div>
        )}

        {status === "failed" && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600">
              Failed to load products. Please try again.
            </p>
          </div>
        )}

        {status === "succeeded" && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {!selectedCategory && totalPages > 1 && (
              <div className="flex justify-center items-center gap-4">
                <button
                  onClick={() => changePage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Previous
                </button>
                <span className="text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => changePage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {status === "succeeded" && products.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">
              No products found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
