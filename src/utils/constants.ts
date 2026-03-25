export const API_BASE_URL = "https://dummyjson.com";

export const API_ENDPOINTS = {
  LOGIN: "/auth/login",
  PRODUCTS: "/products",
  CATEGORIES: "/products/categories",
  PRODUCT_BY_CATEGORY: (category: string) => `/products/category/${category}`,
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: "auth_token",
  AUTH_USER: "auth_user",
  PERSIST_ROOT: "persist:root",
} as const;

export const PRODUCTS_PER_PAGE = 10;
