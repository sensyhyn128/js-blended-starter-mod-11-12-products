// // const skip = (currentPage - 1) * 12;
import axios from 'axios';
import { BASE_URL, ENDPOINTS } from './constants';
axios.defaults.baseURL = BASE_URL;
// export function getCategories() {
//   return fetch(`${BASE_URL}${ENDPOINTS.CATEGORIES}`).then(response => {
//     if (!response.ok) {
//       throw new Error('Не вдалось завантажити категорії :(');
//     }
//     return response.json();
//   });
// }
export function getCategories() {
  return axios.get(`${ENDPOINTS.CATEGORIES}`)
    .then(response => response.data)
}
// export function getProducts() {
//   return fetch(`${BASE_URL}${ENDPOINTS.PRODUCTS}`).then(response => {
//     if (!response.ok) {
//       throw new Error('Не вдалось отримати список товарів :((');
//     }
//     return response.json();
//   });
// }
export function getProducts() {
  return axios(`${ENDPOINTS.PRODUCTS}`).then(response => response.data);
}
// export function getProductsByCategory(category) {
//   return fetch(`${BASE_URL}${ENDPOINTS.PRODUCTS_BY_CATEGORY}${category}`).then(
//     response => {
//       if (!response.ok) {
//         throw new Error(
//           'Не вдалося отримати список товарів за цією категорією :((('
//         );
//       }
//       return response.json();
//     }
//   );
// }
export function getProductsByCategory(category) {
  return axios(`${ENDPOINTS.PRODUCTS_BY_CATEGORY}${category}`).then(response => response.data);
}


export function searchProductsByQuery(query) {
  const params = new URLSearchParams({ q: query })
  return axios(`${ENDPOINTS.PRODUCTS_BY_QUERY}`, { params }).then(response => response.data);
}