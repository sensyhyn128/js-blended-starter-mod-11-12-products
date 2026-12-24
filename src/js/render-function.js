import refs from './refs';

export function renderCategories(arr) {
  refs.categorylist.innerHTML = arr
    .map(category => {
      return `<li class="categories__item">
  <button class="categories__btn" data-category="${category}" type="button">${category}</button>
</li>`;
    })
    .join('');
}

export function renderProducts(arr) {
  const markup = arr
    .map(({ id, thumbnail, title, brand, category, price }) => {
      return `<li class="products__item" data-id="${id}">
                <img class="products__image" src="${thumbnail}" alt="${title}" />
                <p class="products__title">${title}</p>
                <p class="products__brand">
                  <span class="products__brand--bold">Brand: ${brand}</span>
                </p>
                <p class="products__category">Category: ${category}</p>
                <p class="products__price">Price: ${price} $</p>
            </li>`;
    })
    .join('');
  refs.productsList.insertAdjacentHTML('beforeend', markup);
}

export function clearProductsList() {
  refs.productsList.innerHTML = '';
}

export function showLoader() {
  refs.loader.classList.add('is-visible');
}

export function hideLoader() {
  refs.loader.classList.remove('is-visible');
}

export function showNotFound() {
  refs.divNotFound.classList.add('not-found--visible');
}
export function hideNotFound() {
  refs.divNotFound.classList.remove('not-found--visible');
}