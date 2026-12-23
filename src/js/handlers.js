import { getCategories, getProducts } from './products-api';
import { renderCategories, renderProducts } from './render-function';

export function initHomePage() {
  getCategories()
    .then(response => {
      if (response.length > 0) {
        const categories = ['all', ...response];
        renderCategories(categories);
        document
          .querySelector('.categories__btn')
          .classList.add('categories__btn--active');
      }
    })
    .catch(error => {
      console.log(error);
    });
  
    //дістаємо продукти з сервера
    getProducts()
    .then(({products}) => {
      if (products.length > 0) {
        //відмальовуємо список продуктів на сторінці
        renderProducts(products);
      }
    })
    .catch((error) => {
      console.log(error);
    })
}
