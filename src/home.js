import { initHomePage, handleCategoryClick } from './js/handlers';
import refs from './js/refs';

//Логіка сторінки Home
document.addEventListener('DOMContentLoaded', initHomePage);

refs.categorylist.addEventListener('click', handleCategoryClick)