import"./assets/styles-JE8YjOlG.js";const r="https://dummyjson.com",c={CATEGORIES:"/products/category-list",PRODUCTS:"/products"};function l(){return fetch(`${r}${c.CATEGORIES}`).then(t=>{if(!t.ok)throw new Error("Не вдалось завантажити категорії :(");return t.json()})}function p(){return fetch(`${r}${c.PRODUCTS}`).then(t=>{if(!t.ok)throw new Error("Не вдалось отримати список товарів :((");return t.json()})}const n={categorylist:document.querySelector(".categories"),productsList:document.querySelector(".products")};function _(t){n.categorylist.innerHTML=t.map(e=>`<li class="categories__item">
  <button class="categories__btn" data-category="${e}" type="button">${e}</button>
</li>`).join("")}function g(t){const e=t.map(({id:s,thumbnail:a,title:o,brand:i,category:u,price:d})=>`<li class="products__item" data-id="${s}">
                <img class="products__image" src="${a}" alt="${o}" />
                <p class="products__title">${o}</p>
                <p class="products__brand">
                  <span class="products__brand--bold">Brand: ${i}</span>
                </p>
                <p class="products__category">Category: ${u}</p>
                <p class="products__price">Price: ${d} $</p>
            </li>`).join("");n.productsList.insertAdjacentHTML("beforeend",e)}function m(){l().then(t=>{if(t.length>0){const e=["all",...t];_(e),document.querySelector(".categories__btn").classList.add("categories__btn--active")}}).catch(t=>{console.log(t)}),p().then(({products:t})=>{t.length>0&&g(t)}).catch(t=>{console.log(t)})}document.addEventListener("DOMContentLoaded",m);
//# sourceMappingURL=index.js.map
