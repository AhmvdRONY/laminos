(function () {
  const d = document.getElementById("productDetails");
  if (!d) return;
  const id = new URLSearchParams(window.location.search).get("id"),
    p = PRODUCTS.find((i) => i.id === id);
  if (!p) {
    d.innerHTML =
      '<div class="empty-state"><h1>المنتج غير موجود</h1><a class="btn btn-primary" href="index.html">العودة للرئيسية</a></div>';
    return;
  }
  const specs = Object.entries(p.specifications)
    .map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`)
    .join("");
  const thumbs = p.images
    .map(
      (s, i) =>
        `<button class="thumb-btn ${i === 0 ? "active" : ""}" data-image="${s}"><img src="${s}" alt="${p.name} صورة ${i + 1}" loading="lazy"/></button>`,
    )
    .join("");
  const msg = encodeURIComponent(
    `مرحبا، أرغب في طلب المنتج: ${p.name}. الرجاء إرسال السعر والتوفر.`,
  );
  d.innerHTML = `<div class="details-grid"><section><img id="mainImage" class="main-image" src="${p.images[0]}" alt="${p.name}"/><div class="thumb-grid">${thumbs}</div></section><section><p class="eyebrow">${p.categoryLabel || p.category}</p><h1>${p.name}</h1><p>${p.description}</p><h3>المواصفات</h3><ul class="spec-list">${specs}</ul><a class="btn btn-whatsapp" href="https://wa.me/${WHATSAPP_NUMBER}?text=${msg}" target="_blank" rel="noopener noreferrer">اطلب عبر واتساب</a></section></div>`;
  const m = document.getElementById("mainImage");
  d.addEventListener("click", (e) => {
    const b = e.target.closest(".thumb-btn");
    if (!b) return;
    d.querySelectorAll(".thumb-btn").forEach((i) =>
      i.classList.remove("active"),
    );
    b.classList.add("active");
    m.src = b.dataset.image;
  });
})();
