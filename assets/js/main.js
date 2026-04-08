(function () {
  const t = document.getElementById("menuToggle"),
    n = document.getElementById("mainNav");
  if (t && n) {
    let closeBtn = n.querySelector(".nav-close");
    if (!closeBtn) {
      closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "nav-close";
      closeBtn.setAttribute("aria-label", "إغلاق القائمة");
      closeBtn.textContent = "✕";
      n.insertBefore(closeBtn, n.firstChild);
    }

    let overlay = document.querySelector(".nav-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "nav-overlay";
      document.body.appendChild(overlay);
    }

    const mobileQuery = window.matchMedia("(max-width:700px)");
    const openNav = () => {
      if (!mobileQuery.matches) return;
      n.classList.add("open");
      overlay.classList.add("show");
      document.body.classList.add("menu-open");
    };
    const closeNav = () => {
      n.classList.remove("open");
      overlay.classList.remove("show");
      document.body.classList.remove("menu-open");
    };

    t.addEventListener("click", () => {
      if (!mobileQuery.matches) return;
      if (n.classList.contains("open")) closeNav();
      else openNav();
    });
    closeBtn.addEventListener("click", closeNav);
    overlay.addEventListener("click", closeNav);
    n.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeNav();
    });

    mobileQuery.addEventListener("change", () => {
      if (!mobileQuery.matches) closeNav();
    });
  }
  const page = (
    window.location.pathname.split("/").pop() || "index.html"
  ).toLowerCase();
  const pageLabels = {
    "index.html": "الصفحة الرئيسية",
    "windows.html": "صفحة النوافذ",
    "doors.html": "صفحة الأبواب",
    "kitchens.html": "صفحة المطابخ",
    "quote.html": "صفحة طلب عرض السعر",
    "faq.html": "صفحة الأسئلة",
    "privacy.html": "صفحة الخصوصية",
    "terms.html": "صفحة الشروط",
    "warranty.html": "صفحة الضمان",
    "product.html": "صفحة المنتج",
  };
  const pageLabel = pageLabels[page] || "الموقع";

  function showToast(msg) {
    let toast = document.querySelector(".toast-note");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast-note";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2200);
  }

  // Normalize nav: keep quote in "more" menu only
  if (n) {
    const quoteTop = n.querySelector(
      'a[href="index.html#quoteForm"], a[href="quote.html"]',
    );
    if (quoteTop) quoteTop.remove();

    const links = {
      quote: n.querySelector('a[href="quote.html"]') || null,
      faq: n.querySelector('a[href="faq.html"]'),
      privacy: n.querySelector('a[href="privacy.html"]'),
      terms: n.querySelector('a[href="terms.html"]'),
      warranty: n.querySelector('a[href="warranty.html"]'),
    };

    // remove existing legal links from top-level before building dropdown
    ["faq", "privacy", "terms", "warranty"].forEach(
      (k) => links[k] && links[k].remove(),
    );

    let more = n.querySelector(".nav-more");
    if (!more) {
      more = document.createElement("div");
      more.className = "nav-more";
      more.innerHTML =
        '<button type="button" class="nav-more-toggle" aria-label="قائمة المزيد">المزيد ▾</button><div class="nav-more-menu"></div>';
      n.appendChild(more);
    }

    const menu = more.querySelector(".nav-more-menu");
    if (menu) {
      menu.innerHTML = "";
      const mk = (href, text) => {
        const a = document.createElement("a");
        a.href = href;
        a.textContent = text;
        return a;
      };
      menu.appendChild(mk("quote.html", "طلب عرض سعر"));
      menu.appendChild(mk("faq.html", "الأسئلة"));
      menu.appendChild(mk("privacy.html", "الخصوصية"));
      menu.appendChild(mk("terms.html", "الشروط"));
      menu.appendChild(mk("warranty.html", "الضمان"));
    }

    const moreToggle = more.querySelector(".nav-more-toggle");
    if (moreToggle && menu) {
      moreToggle.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        more.classList.toggle("open");
      });

      menu.addEventListener("click", () => {
        more.classList.remove("open");
      });

      document.addEventListener("click", (e) => {
        if (!more.contains(e.target)) {
          more.classList.remove("open");
        }
      });
    }
  }

  // Keep quote form only on dedicated quote page
  const isHome =
    /\/index\.html$/i.test(window.location.pathname) ||
    /\/$/i.test(window.location.pathname);
  if (isHome) {
    const homeQuoteForm = document.getElementById("quoteForm");
    if (homeQuoteForm) {
      const section = homeQuoteForm.closest("section");
      if (section) section.remove();
    }
  }
  const g = document.getElementById("featuredGrid");
  if (g)
    g.innerHTML = PRODUCTS.slice(0, 3)
      .map(
        (p) =>
          `<article class="product-card"><img src="${p.images[0]}" alt="${p.name}" loading="lazy"/><div class="card-content"><p class="badge">${p.categoryLabel || p.category}</p><h3>${p.name}</h3><p>${p.shortDescription}</p><a class="card-link" href="product.html?id=${p.id}">عرض التفاصيل</a></div></article>`,
      )
      .join("");

  // Ensure large showcase gallery (40+ rows) on homepage
  const showcase = document.querySelector(".showcase-list");
  if (showcase) {
    const categoryFromText = (text) => {
      const t = (text || "").toLowerCase();
      if (t.includes("مطبخ")) return "kitchens";
      if (t.includes("باب") || t.includes("دخول") || t.includes("أمان")) return "doors";
      if (t.includes("واجهة") || t.includes("عقار") || t.includes("معماري")) return "facades";
      return "windows";
    };

    const pools = {
      windows: [
        "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1800&q=82",
        "https://images.unsplash.com/photo-1616593969747-4797dc75033e?auto=format&fit=crop&w=1800&q=82",
        "https://images.unsplash.com/photo-1617104551722-3b2d5136647b?auto=format&fit=crop&w=1800&q=82",
        "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=1800&q=82"
      ],
      doors: [
        "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1800&q=82",
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=82",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=82"
      ],
      kitchens: [
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1800&q=82",
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1800&q=82",
        "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1800&q=82"
      ],
      facades: [
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=82",
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1800&q=82"
      ]
    };

    const imageFor = (category, seed) => {
      const list = pools[category] || pools.windows;
      const base = list[(seed - 1) % list.length];
      return `${base}&v=${seed}`;
    };

    // Match each existing row with a relevant non-repeating image
    const existingRows = showcase.querySelectorAll(".showcase-row");
    existingRows.forEach((row, idx) => {
      const img = row.querySelector("img");
      const title = row.querySelector("h3");
      const desc = row.querySelector("p");
      const category = categoryFromText(`${title ? title.textContent : ""} ${desc ? desc.textContent : ""}`);
      const source = imageFor(category, idx + 1);
      if (img) {
        img.src = source;
        img.loading = "lazy";
        img.alt = title ? title.textContent.trim() : img.alt;
      }
    });

    // Restore rich gallery count (40+) without deleting original content
    if (showcase.children.length < 42) {
      const templates = Array.from(showcase.querySelectorAll(".showcase-row")).map((row) => {
        const h = row.querySelector("h3")?.textContent?.trim() || "تفاصيل تنفيذ";
        const p = row.querySelector("p")?.textContent?.trim() || "تنفيذات واقعية بخامات ألمنيوم عالية الجودة.";
        return { h, p };
      });
      let seed = existingRows.length + 1;
      while (showcase.children.length < 42 && templates.length) {
        for (const item of templates) {
          if (showcase.children.length >= 42) break;
          const category = categoryFromText(`${item.h} ${item.p}`);
          const a = document.createElement("article");
          a.className = "showcase-row";
          a.innerHTML = `<img src="${imageFor(category, seed)}" alt="${item.h}" loading="lazy"/><div class="showcase-copy"><h3>${item.h}</h3><p>${item.p}</p></div>`;
          showcase.appendChild(a);
          seed++;
        }
      }
    }
  }

  // Floating WhatsApp button on all pages
  let waMessage = `مرحباً Laminos، أريد استشارة بخصوص ${pageLabel}.`;
  if (page === "product.html") {
    const productName = new URLSearchParams(window.location.search).get("id");
    const p =
      typeof PRODUCTS !== "undefined"
        ? PRODUCTS.find((x) => x.id === productName)
        : null;
    if (p) waMessage = `مرحباً Laminos، أريد الاستفسار عن المنتج: ${p.name}.`;
  }
  const wa = document.createElement("a");
  wa.className = "floating-whatsapp liquid-glass";
  wa.href = "https://wa.me/201503773790?text=" + encodeURIComponent(waMessage);
  wa.target = "_blank";
  wa.rel = "noopener noreferrer";
  wa.setAttribute("aria-label", "التواصل عبر واتساب");
  wa.textContent = "واتساب";
  document.body.appendChild(wa);

  // Quote form to WhatsApp
  const quoteForm = document.getElementById("quoteForm");
  if (quoteForm) {
    const phoneInput = quoteForm.querySelector('input[name="phone"]');
    if (phoneInput) {
      phoneInput.setAttribute("inputmode", "numeric");
      phoneInput.setAttribute("maxlength", "15");
      phoneInput.addEventListener("input", () => {
        phoneInput.value = (phoneInput.value || "").replace(/\D+/g, "");
      });
    }

    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const data = new FormData(quoteForm);
      const msg =
        `مرحباً Laminos، أريد عرض سعر:%0A` +
        `الصفحة: ${encodeURIComponent(pageLabel)}%0A` +
        `الاسم: ${encodeURIComponent(data.get("name") || "")}%0A` +
        `الهاتف: ${encodeURIComponent(data.get("phone") || "")}%0A` +
        `النوع: ${encodeURIComponent(data.get("category") || "")}%0A` +
        `المقاس: ${encodeURIComponent(data.get("size") || "")}%0A` +
        `اللون: ${encodeURIComponent(data.get("color") || "")}%0A` +
        `الموقع: ${encodeURIComponent(data.get("location") || "")}%0A` +
        `تفاصيل إضافية: ${encodeURIComponent(data.get("notes") || "")}`;
      showToast("تم تجهيز رسالتك. سيتم فتح واتساب الآن.");
      window.setTimeout(() => {
        window.open(`https://wa.me/201503773790?text=${msg}`, "_blank");
      }, 350);
    });
  }

  // PWA: manifest + service worker + install prompt
  if (!document.querySelector('link[rel="manifest"]')) {
    const manifestLink = document.createElement("link");
    manifestLink.rel = "manifest";
    manifestLink.href = "manifest.webmanifest";
    document.head.appendChild(manifestLink);
  }
  if (!document.querySelector('meta[name="theme-color"]')) {
    const theme = document.createElement("meta");
    theme.name = "theme-color";
    theme.content = "#0f1115";
    document.head.appendChild(theme);
  }
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  let deferredInstall = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstall = e;
    let installBtn = document.querySelector(".install-app-btn");
    if (!installBtn) {
      installBtn = document.createElement("button");
      installBtn.type = "button";
      installBtn.className = "install-app-btn";
      installBtn.textContent = "تثبيت التطبيق";
      document.body.appendChild(installBtn);
    }
    installBtn.style.display = "inline-flex";
    installBtn.onclick = async () => {
      if (!deferredInstall) return;
      deferredInstall.prompt();
      await deferredInstall.userChoice;
      deferredInstall = null;
      installBtn.style.display = "none";
    };
  });
})();
