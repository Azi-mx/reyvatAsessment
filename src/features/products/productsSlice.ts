import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/services/api";
import { API_ENDPOINTS, PRODUCTS_PER_PAGE } from "@/utils/constants";
import type { Product, ProductsResponse, Category, AsyncStatus } from "@/types";

interface ProductsState {
  products: Product[];
  categories: Category[];
  selectedCategory: string | null;
  currentPage: number;
  totalProducts: number;
  status: AsyncStatus;
  categoriesStatus: AsyncStatus;
  error: string | null;
}

const initialState: ProductsState = {
  products: [],
  categories: [],
  selectedCategory: null,
  currentPage: 1,
  totalProducts: 0,
  status: "idle",
  categoriesStatus: "idle",
  error: null,
};

export const fetchProductsAsync = createAsyncThunk(
  "products/fetchProducts",
  async (page: number = 1, { rejectWithValue }) => {
    try {
      const skip = (page - 1) * PRODUCTS_PER_PAGE;
      const response = await api.get<ProductsResponse>(
        `${API_ENDPOINTS.PRODUCTS}?limit=${PRODUCTS_PER_PAGE}&skip=${skip}`,
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch products",
      );
    }
  },
);

export const fetchCategoriesAsync = createAsyncThunk(
  "products/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get<Category[]>(API_ENDPOINTS.CATEGORIES);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch categories",
      );
    }
  },
);

export const fetchProductsByCategoryAsync = createAsyncThunk(
  "products/fetchProductsByCategory",
  async (category: string, { rejectWithValue }) => {
    try {
      const response = await api.get<ProductsResponse>(
        API_ENDPOINTS.PRODUCT_BY_CATEGORY(category),
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch products",
      );
    }
  },
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.currentPage = 1;
    },
    setPage: (state, action) => {
      state.currentPage = action.payload;
    },
    resetFilters: (state) => {
      state.selectedCategory = null;
      state.currentPage = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsAsync.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProductsAsync.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.products = action.payload.products;
        state.totalProducts = action.payload.total;
        state.error = null;
      })
      .addCase(fetchProductsAsync.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(fetchCategoriesAsync.pending, (state) => {
        state.categoriesStatus = "loading";
      })
      .addCase(fetchCategoriesAsync.fulfilled, (state, action) => {
        state.categoriesStatus = "succeeded";
        state.categories = action.payload;
      })
      .addCase(fetchCategoriesAsync.rejected, (state, action) => {
        state.categoriesStatus = "failed";
        state.error = action.payload as string;
      })
      .addCase(fetchProductsByCategoryAsync.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProductsByCategoryAsync.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.products = action.payload.products;
        state.totalProducts = action.payload.total;
        state.error = null;
      })
      .addCase(fetchProductsByCategoryAsync.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { setCategory, setPage, resetFilters } = productsSlice.actions;
export default productsSlice.reducer;
