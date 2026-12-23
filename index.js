import"./assets/styles-JE8YjOlG.js";const s="https://dummyjson.com",a={CATEGORIES:"/products/category-list",PRODUCTS:"/products",PRODUCTS_BY_CATEGORY:"/products/category/"};function _(){return fetch(`${s}${a.CATEGORIES}`).then(t=>{if(!t.ok)throw new Error("Не вдалось завантажити категорії :(");return t.json()})}function l(){return fetch(`${s}${a.PRODUCTS}`).then(t=>{if(!t.ok)throw new Error("Не вдалось отримати список товарів :((");return t.json()})}function f(t){return fetch(`${s}${a.PRODUCTS_BY_CATEGORY}${t}`).then(e=>{if(!e.ok)throw new Error("Не вдалося отримати список товарів за цією категорією :(((");return e.json()})}const o={categorylist:document.querySelector(".categories"),productsList:document.querySelector(".products")};function p(t){o.categorylist.innerHTML=t.map(e=>`<li class="categories__item">
  <button class="categories__btn" data-category="${e}" type="button">${e}</button>
</li>`).join("")}function n(t){const e=t.map(({id:r,thumbnail:c,title:i,brand:u,category:d,price:g})=>`<li class="products__item" data-id="${r}">
                <img class="products__image" src="${c}" alt="${i}" />
                <p class="products__title">${i}</p>
                <p class="products__brand">
                  <span class="products__brand--bold">Brand: ${u}</span>
                </p>
                <p class="products__category">Category: ${d}</p>
                <p class="products__price">Price: ${g} $</p>
            </li>`).join("");o.productsList.insertAdjacentHTML("beforeend",e)}function h(){o.productsList.innerHTML=""}function m(){_().then(t=>{if(t.length>0){const e=["all",...t];p(e),document.querySelector(".categories__btn").classList.add("categories__btn--active")}}).catch(t=>{console.log(t)}),l().then(({products:t})=>{t.length>0&&n(t)}).catch(t=>{console.log(t)})}function y(t){if(t.target.nodeName!=="BUTTON")return;const e=t.target.dataset.category;if(h(),e==="all"){l().then(({products:r})=>{r.length>0&&n(r)}).catch(r=>{console.log(r)});return}f(e).then(({products:r})=>{document.querySelectorAll(".categories__btn").forEach(c=>{c.classList.contains("categories__btn--active")&&c.classList.remove("categories__btn--active")}),t.target.classList.add("categories__btn--active"),r.length>0&&n(r)})}document.addEventListener("DOMContentLoaded",m);o.categorylist.addEventListener("click",y);
//# sourceMappingURL=index.js.map
