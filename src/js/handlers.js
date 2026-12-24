import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import {
  getCategories,
  getProducts,
  getProductsByCategory,
  searchProductsByQuery,
} from './products-api';
import {
  renderCategories,
  renderProducts,
  clearProductsList,
  showLoader,
  hideLoader,
} from './render-function';
import refs from './refs';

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
  document.querySelectorAll('.categories__btn').forEach(btn => {
    if (btn.classList.contains('categories__btn--active')) {
      btn.classList.remove('categories__btn--active');
    }
  });
  event.target.classList.add('categories__btn--active');
  // запускаємо лоадер
  // скидається помилка
  if (category === 'all') {
    getProducts()
      .then(({ products }) => {
        if (products.length > 0) {
          renderProducts(products);
        } else {
          // показати сповіщення , що за цим запитом немає даних
        }
      })
      .catch(error => {
        // відображаємо помилку
        console.log(error);
      })
      .finally(() => {
        // ховаємо лоадер
      });
    return;
  }

  getProductsByCategory(category)
    .then(({ products }) => {
      if (products.length > 0) {
        renderProducts(products);
      } else {
        // показати сповіщення , що за цим запитом немає даних
      }
    })
    .catch(error => {
      // відображаємо помилку
      console.log(error);
    })
    .finally(() => {
      // ховаємо лоадер
    });
}

export function handleSearchBar(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const query = formData.get('searchValue').trim();
  clearProductsList();
  showLoader();
  refs.divNotFound.classList.remove('not-found--visible');
  if (query === '') {
    iziToast.error({
      title: 'Error',
      message: 'Будь ласка, введіть запит!',
      position: 'topRight',
      timeout: 5000,
    });
    return;
  }
  searchProductsByQuery(query)
    .then(({ products }) => {
      if (products.length > 0) {
        renderProducts(products);
      } else {
        refs.divNotFound.classList.add('not-found--visible');
      }
    })
    .catch(() => {
      iziToast.error({
        title: 'Error',
        message: 'Щось пішло не так, спробуйте ще раз :(',
        position: 'topRight',
        timeout: 5000,
      });
    })
    .finally(() => {
      hideLoader();
    });
  // event.currentTarget.reset();
}
