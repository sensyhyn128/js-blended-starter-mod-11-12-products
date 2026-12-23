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
