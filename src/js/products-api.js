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
