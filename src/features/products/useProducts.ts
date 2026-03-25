import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/app/store";
import {
  fetchProductsAsync,
  fetchCategoriesAsync,
  fetchProductsByCategoryAsync,
  setCategory,
  setPage,
  resetFilters,
} from "./productsSlice";

export const useProducts = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    products,
    categories,
    selectedCategory,
    currentPage,
    totalProducts,
    status,
    categoriesStatus,
    error,
  } = useSelector((state: RootState) => state.products);

  const fetchProducts = useCallback(
    (page: number = 1) => {
      dispatch(fetchProductsAsync(page));
    },
    [dispatch],
  );

  const fetchCategories = useCallback(() => {
    dispatch(fetchCategoriesAsync());
  }, [dispatch]);

  const filterByCategory = useCallback(
    (category: string | null) => {
      if (category) {
        dispatch(setCategory(category));
        dispatch(fetchProductsByCategoryAsync(category));
      } else {
        dispatch(resetFilters());
        dispatch(fetchProductsAsync(1));
      }
    },
    [dispatch],
  );

  const changePage = useCallback(
    (page: number) => {
      dispatch(setPage(page));
      if (selectedCategory) {
        dispatch(fetchProductsByCategoryAsync(selectedCategory));
      } else {
        dispatch(fetchProductsAsync(page));
      }
    },
    [dispatch, selectedCategory],
  );

  const handleResetFilters = useCallback(() => {
    dispatch(resetFilters());
  }, [dispatch]);

  return {
    products,
    categories,
    selectedCategory,
    currentPage,
    totalProducts,
    status,
    categoriesStatus,
    error,
    fetchProducts,
    fetchCategories,
    filterByCategory,
    changePage,
    resetFilters: handleResetFilters,
  };
};
