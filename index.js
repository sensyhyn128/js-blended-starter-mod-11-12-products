import"./assets/styles-JE8YjOlG.js";const n="https://dummyjson.com",s={CATEGORIES:"/products/category-list",PRODUCTS:"/products",PRODUCTS_BY_CATEGORY:"/products/category/"};function g(){return fetch(`${n}${s.CATEGORIES}`).then(t=>{if(!t.ok)throw new Error("Не вдалось завантажити категорії :(");return t.json()})}function _(){return fetch(`${n}${s.PRODUCTS}`).then(t=>{if(!t.ok)throw new Error("Не вдалось отримати список товарів :((");return t.json()})}function p(t){return fetch(`${n}${s.PRODUCTS_BY_CATEGORY}${t}`).then(e=>{if(!e.ok)throw new Error("Не вдалося отримати список товарів за цією категорією :(((");return e.json()})}const o={categorylist:document.querySelector(".categories"),productsList:document.querySelector(".products")};function f(t){o.categorylist.innerHTML=t.map(e=>`<li class="categories__item">
  <button class="categories__btn" data-category="${e}" type="button">${e}</button>
</li>`).join("")}function i(t){const e=t.map(({id:r,thumbnail:c,title:a,brand:u,category:d,price:l})=>`<li class="products__item" data-id="${r}">
                <img class="products__image" src="${c}" alt="${a}" />
                <p class="products__title">${a}</p>
                <p class="products__brand">
                  <span class="products__brand--bold">Brand: ${u}</span>
                </p>
                <p class="products__category">Category: ${d}</p>
                <p class="products__price">Price: ${l} $</p>
            </li>`).join("");o.productsList.insertAdjacentHTML("beforeend",e)}function h(){o.productsList.innerHTML=""}function m(){g().then(t=>{if(t.length>0){const e=["all",...t];f(e),document.querySelector(".categories__btn").classList.add("categories__btn--active")}}).catch(t=>{console.log(t)}),_().then(({products:t})=>{t.length>0&&i(t)}).catch(t=>{console.log(t)})}function y(t){if(t.target.nodeName!=="BUTTON")return;const e=t.target.dataset.category;p(e).then(({products:r})=>{document.querySelectorAll(".categories__btn").forEach(c=>{c.classList.contains("categories__btn--active")&&c.classList.remove("categories__btn--active")}),t.target.classList.add("categories__btn--active"),h(),r.length>0&&i(r)})}document.addEventListener("DOMContentLoaded",m);o.categorylist.addEventListener("click",y);
//# sourceMappingURL=index.js.map
