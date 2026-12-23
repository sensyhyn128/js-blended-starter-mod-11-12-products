// const skip = (currentPage - 1) * 12;

import { BASE_URL, ENDPOINTS } from './constants';

export function getCategories() {
  return fetch(`${BASE_URL}${ENDPOINTS.CATEGORIES}`).then(response => {
    if (!response.ok) {
      throw new Error('Не вдалось завантажити категорії :(');
    }
    return response.json();
  });
}

export function getProducts() {
  return fetch(`${BASE_URL}${ENDPOINTS.PRODUCTS}`).then(response => {
    if (!response.ok) {
      throw new Error('Не вдалось отримати список товарів :((');
    }
    return response.json();
  });
}

export function getProductsByCategory(category) {
  return fetch(`${BASE_URL}${ENDPOINTS.PRODUCTS_BY_CATEGORY}${category}`).then(
    response => {
      if (!response.ok) {
        throw new Error(
          'Не вдалося отримати список товарів за цією категорією :((('
        );
      }
      return response.json();
    }
  );
}
