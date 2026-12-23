import {
  getCategories,
  getProducts,
  getProductsByCategory,
} from './products-api';
import {
  renderCategories,
  renderProducts,
  clearProductsList,
} from './render-function';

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
    .then(({ products }) => {
      if (products.length > 0) {
        //відмальовуємо список продуктів на сторінці
        renderProducts(products);
      }
    })
    .catch(error => {
      console.log(error);
    });
}

export function handleCategoryClick(event) {
  if (event.target.nodeName !== 'BUTTON') return;
  const category = event.target.dataset.category;
  clearProductsList();
  if (category === 'all') {
    getProducts()
      .then(({ products }) => {
        if (products.length > 0) {
          renderProducts(products);
        }
      })
      .catch(error => {
        console.log(error);
      });
    return;
  }

  getProductsByCategory(category).then(({ products }) => {
    document.querySelectorAll('.categories__btn').forEach(btn => {
      if (btn.classList.contains('categories__btn--active')) {
        btn.classList.remove('categories__btn--active');
      }
    });
    event.target.classList.add('categories__btn--active');

    if (products.length > 0) {
      renderProducts(products);
    }
  });
}
