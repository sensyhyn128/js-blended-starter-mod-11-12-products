import { initHomePage, handleCategoryClick, handleSearchBar } from './js/handlers';

import refs from './js/refs';

//Логіка сторінки Home
document.addEventListener('DOMContentLoaded', initHomePage);

refs.categorylist.addEventListener('click', handleCategoryClick)
// ПРОПУСТИЛИ 4 КРОК

refs.form.addEventListener('submit', handleSearchBar)