// Список товарів із пагінацією https://dummyjson.com/products?limit=12&skip=0

// Один товар за ID https://dummyjson.com/products/{id}

// Пошук товарів https://dummyjson.com/products/search?q={query}

// Список категорій https://dummyjson.com/products/category-list

// Товари за категорією https://dummyjson.com/products/category/{category}

export const BASE_URL = 'https://dummyjson.com';

export const ENDPOINTS = {
  CATEGORIES: '/products/category-list',
  PRODUCTS: '/products',
  PRODUCTS_BY_CATEGORY: '/products/category/',
  PRODUCTS_BY_QUERY: '/products/search',
};

