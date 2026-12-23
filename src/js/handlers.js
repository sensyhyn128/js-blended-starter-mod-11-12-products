import { getCategories } from './products-api';
import { renderCategories } from './render-function';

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
}
