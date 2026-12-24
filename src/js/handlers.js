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
  hideNotFound,
  showNotFound,
} from './render-function';
import refs from './refs';

export function initHomePage() {
  showLoader();
  getCategories()
    .then(response => {
      if (response.length > 0) {
        const categories = ['all', ...response];
        renderCategories(categories);
        document
          .querySelector('.categories__btn')
          .classList.add('categories__btn--active');
      } else {
        showNotFound();
      }
    })
    .catch(error => {
      iziToast.error({
        title: 'Error',
        message: 'Щось пішло не так...',
        position: 'topRight',
        timeout: 5000,
      });
      console.log(error);
    })
    .finally(() => {
      hideLoader();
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
  showLoader();
  hideNotFound();
  if (category === 'all') {
    getProducts()
      .then(({ products }) => {
        if (products.length > 0) {
          renderProducts(products);
        } else {
          showNotFound();
        }
      })
      .catch(error => {
        iziToast.error({
          title: 'Error',
        message: 'Щось пішло не так...',
        position: 'topRight',
        timeout: 5000,
        })
        console.log(error);
      })
      .finally(() => {
        hideLoader()
      });
    return;
  }

  getProductsByCategory(category)
    .then(({ products }) => {
      if (products.length > 0) {
        renderProducts(products);
      } else {
        showNotFound();
      }
    })
    .catch(error => {
      iziToast.error({
        title: 'Error',
        message: 'Щось пішло не так...',
        position: 'topRight',
        timeout: 5000,
      })
      console.log(error);
    })
    .finally(() => {
      hideLoader()
    });
}

export function handleSearchBar(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const query = formData.get('searchValue').trim();
  clearProductsList();
  showLoader();
  hideNotFound();
 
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
        showNotFound();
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

refs.clearBtn.addEventListener('click', () => {
  refs.form.reset();
  clearProductsList();
  showLoader();
  hideNotFound();
  getProducts().then(({products}) => {
    if (products.length > 0) {
      renderProducts(products);
    } else {
      showNotFound();
    }
  }).catch(() => {
    iziToast.error({
        title: 'Error',
        message: 'Продуктів не знайдено.',
        position: 'topRight',
        timeout: 5000,
      })
  }).finally(() => {
    hideLoader();
  });
})