import"./assets/styles-JE8YjOlG.js";const o="https://dummyjson.com",n={CATEGORIES:"/products/category-list"};function c(){return fetch(`${o}${n.CATEGORIES}`).then(t=>{if(!t.ok)throw new Error("Не вдалось завантажити категорії :(");return t.json()})}const r={categorylist:document.querySelector(".categories")};function i(t){r.categorylist.innerHTML=t.map(e=>`<li class="categories__item">
  <button class="categories__btn" data-category="${e}" type="button">${e}</button>
</li>`).join("")}function s(){c().then(t=>{if(t.length>0){const e=["all",...t];i(e),document.querySelector(".categories__btn").classList.add("categories__btn--active")}}).catch(t=>{console.log(t)})}document.addEventListener("DOMContentLoaded",s);
//# sourceMappingURL=index.js.map
