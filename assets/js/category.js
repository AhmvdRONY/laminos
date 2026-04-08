(function () {
  const c = document.body.dataset.categoryPage,
    g = document.getElementById("categoryGrid"),
    f = document.getElementById("filterBar");
  if (!c || !g || !f) return;
  const p = PRODUCTS.filter((i) => i.category === c),
    tags = ["الكل", ...new Set(p.flatMap((i) => i.tags))];
  let a = "الكل";
  const rf = () =>
    (f.innerHTML = tags
      .map(
        (t) =>
          `<button class="filter-btn ${t === a ? "active" : ""}" data-tag="${t}">${t}</button>`,
      )
      .join(""));
  const rp = () => {
    const list = a === "الكل" ? p : p.filter((i) => i.tags.includes(a));
    g.innerHTML = list
      .map(
        (i) =>
          `<article class="product-card"><img src="${i.images[0]}" alt="${i.name}" loading="lazy"/><div class="card-content"><p class="badge">${i.tags[0]}</p><h3>${i.name}</h3><p>${i.shortDescription}</p><a class="card-link" href="product.html?id=${i.id}">عرض التفاصيل</a></div></article>`,
      )
      .join("");
  };
  f.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-tag]");
    if (!b) return;
    a = b.dataset.tag;
    rf();
    rp();
  });
  rf();
  rp();
})();
