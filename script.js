// Cambiá este número por el WhatsApp real de la empresa (código de país + número, sin + ni espacios)
const WHATSAPP_NUMBER = "595981551911";

const CATEGORIES = [
  "Todos",
  "Bioseguridad",
  "Cirugía",
  "Higiene y Papel",
];

// Si creás una carpeta "img" junto a index.html y ponés tus fotos ahí con esos nombres,
// el catálogo carga directo tu foto local; si aún no está, usa la imagen de respaldo.
const PRODUCTS = [
  {
    id: "ins-01",
    code: "MED-202S",
    name: "Guantes de Nitrilo Azules Talle S",
    category: "Bioseguridad",
    unit: "Caja x 10 unid. · Talle S",
    stock: "Stock inmediato",
    description:
      "Guantes de nitrilo azules descartables sin polvo y libres de látex, con alta resistencia y agarre para examen y clínica.",
    localImage: "img/295202.jpg",
    image:
      "https://photo-link-request.netlify.app/guantes-nitrilo-euromix.jpg"
  },
  {
    id: "ins-02",
    code: "MED-202M",
    name: "Guantes de Nitrilo Azules Talle M",
    category: "Bioseguridad",
    unit: "Caja x 10 unid. · Talle M",
    stock: "Stock inmediato",
    description:
      "Guantes de nitrilo azules descartables sin polvo y libres de látex, con alta resistencia y agarre para examen y clínica.",
    localImage: "img/295202.jpg",
    image:
      "https://photo-link-request.netlify.app/guantes-nitrilo-euromix.jpg"
  },
  {
    id: "ins-03",
    code: "MED-202L",
    name: "Guantes de Nitrilo Azules Talle L",
    category: "Bioseguridad",
    unit: "Caja x 10 unid. · Talle L",
    stock: "Stock inmediato",
    description:
      "Guantes de nitrilo azules descartables sin polvo y libres de látex, con alta resistencia y agarre para examen y clínica.",
    localImage: "img/295202.jpg",
    image:
      "https://photo-link-request.netlify.app/guantes-nitrilo-euromix.jpg"
  },
  {
    id: "ins-04",
    code: "MED-203",
    name: "Guantes Quirúrgicos Esterilizados Sensitex",
    category: "Cirugía",
    unit: "Par esterilizado · N° 7.0",
    stock: "Stock inmediato",
    description:
      "Guantes quirúrgicos esterilizados Mucambo Sensitex anatómicos y confortables, de alta sensibilidad y garantía de esterilidad.",
    localImage: "img/295203.jpg",
    image:
    "https://i.postimg.cc/8CZ8sbqG/Gemini-Generated-Image-(2).jpg"
  },
  {
    id: "ins-05",
    code: "MED-469",
    name: "Compresas Estériles con Hilo Radiopaco",
    category: "Cirugía",
    unit: "Sobre estéril",
    stock: "Stock inmediato",
    description:
      "Compresas estériles con hilo radiopaco de alta absorción para procedimientos quirúrgicos y control de seguridad.",
    localImage: "img/295469.jpg",
    image:
      "https://i.postimg.cc/Hxnc5K7d/Gemini-Generated-Image-(1).jpg"
  },
  {
    id: "ins-06",
    code: "MED-465",
    name: "Gasa Compresa en Trozos Estéril ETO",
    category: "Cirugía",
    unit: "100 trozos · 7.5 x 7.5 cm (8 ply)",
    stock: "Stock disponible",
    description:
      "Gasa compresa en trozos esterilizada por ETO, de alta absorción y calidad clínica para curaciones y uso hospitalario.",
    localImage: "img/295465.jpg",
    image:
      "https://i.postimg.cc/hPY14QyG/Gemini-Generated-Image.jpg"
  },
  {
    id: "ins-07",
    code: "MED-204",
    name: "Paño Corporal con Clorhexidina",
    category: "Bioseguridad",
    unit: "1 paño · 20 x 20 cm",
    stock: "Stock inmediato",
    description:
      "Paño descartable hipoalergénico para higiene corporal con solución jabonosa de clorhexidina, sin agua y sin enjuague.",
    localImage: "img/295204.jpg",
    image:
      "https://i.postimg.cc/qMN2FMkm/Whats-App-Image-2026-12-03-at-21-02-43.jpg"
  },
  {
    id: "ins-08",
    code: "MED-473",
    name: "mascarillas quirúrgicas",
    category: "Bioseguridad",
    unit: " 50 unid.caja",
    stock: "Stock inmediato",
    description:
      "mascarillas quirúrgicas .",
    localImage: "img/295473.jpg",
    image:
      "https://i.postimg.cc/NjY4y3dc/Gemini-Generated-Image-xvowkxxvowkxxvow.jpg"
  },
  {
    id: "ins-09",
    code: "MED-466",
    name: "cubre camillas y dental",
    category: "Bioseguridad",
    unit: "x10 unidades x caja ",
    stock: "Stock inmediato",
    description:
      "Cubre camillas y dental de alta calidad para uso hospitalario.",
    localImage: "img/295466.jpg",
    image:
      "https://i.postimg.cc/zfQKk6FR/Gemini-Generated-Image-xvowkxxvowkxxvow-(1).jpg"
  },
  {
    id: "ins-10",
    code: "MED-472",
    name: "coflas blancas",
    category: "Bioseguridad",
    unit:"x100 unidades x caja",
    stock: "Stock inmediato",
    description:
      "coflas blancas.",
    localImage: "img/295472.jpg",
    image:
      "https://i.postimg.cc/vHX1zCQ4/Gemini-Generated-Image-7nqd9f7nqd9f7nqd.jpg"
  },
  {
    id: "ins-11",
    code: "MED-463",
    name: "batas blancas tnt livianos",
    category: "Bioseguridad",
    unit: "10 unid. x caja",
    stock: "Stock inmediato",
    description:
      "Batas blancas tnt livianos.",
    localImage: "img/295463.jpg",
    image:
      "https://i.postimg.cc/jjfdG1rW/Gemini-Generated-Image-q01e3gq01e3gq01e.jpg"
  },
  {
    id: "ins-12",
    code: "MED-461G",
    name: "cubre calzados blancos",
    category: "Bioseguridad",
    unit: "100 unid. x caja",
    stock: "Stock inmediato",
    description:
      "Cubre calzados blancos.",
    localImage: "img/295461.jpg",
    image:
      "https://i.postimg.cc/hGRq7PHv/Captura-de-pantalla-2026-12-13-230545.png"
  },
  {
    id: "ins-12",
    code: "MED-461G",
    name: "geringas sin aguja ",
    category: "CIRUGÍA",
    unit: "3ml x 100 unid. x caja  5ml x 100 unid. x caja 10ml `x 250 unid. x caja",
    stock: "limitada",
    description: "geringas sin aguja.",
    localImage: "img/295461.jpg",
    image: "https://i.postimg.cc/g0140n5T/images-(16).jpg"
  },
  {
    id: "ins-16",
    code: "MED-461C",
    name: "guantes de latex con polvo talle M,L ",
    category: "Bioseguridad",
    unit: "10 unid por caja",
    stock: "Promoción activa",
    description:
      "Combo que incluye 4 paquetes x 12 rollos de papel higiénico Job doble hoja, 1 rollo de bolsas de basura (x 10, 50 x 55 cm) y 1 par de guantes multiuso de látex reforzados.",
    localImage: "img/295461.jpg",
    image:
    "https://i.postimg.cc/bN0tG697/Gemini-Generated-Image-alryr8alryr8alry.jpg"
  }
];

function getProductImageSrc(product) {
  return product.localImage || product.image;
}

// Estado de la aplicación
const state = {
  selectedCategory: "Todos",
  searchQuery: "",
  quote: [],
  activeDetailProduct: null,
  detailQty: 1
};

// Elementos del DOM
const els = {
  categoryChips: document.getElementById("categoryChips"),
  catalogGrid: document.getElementById("catalogGrid"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  resultsCount: document.getElementById("resultsCount"),
  topQuoteCount: document.getElementById("topQuoteCount"),
  bottomQuoteCount: document.getElementById("bottomQuoteCount"),

  // Detalle
  detailBackdrop: document.getElementById("detailBackdrop"),
  closeDetailBtn: document.getElementById("closeDetailBtn"),
  detailImg: document.getElementById("detailImg"),
  detailCategory: document.getElementById("detailCategory"),
  detailTitle: document.getElementById("detailTitle"),
  detailCode: document.getElementById("detailCode"),
  detailUnit: document.getElementById("detailUnit"),
  detailStock: document.getElementById("detailStock"),
  detailDesc: document.getElementById("detailDesc"),
  detailMinusBtn: document.getElementById("detailMinusBtn"),
  detailPlusBtn: document.getElementById("detailPlusBtn"),
  detailQtyValue: document.getElementById("detailQtyValue"),
  addFromDetailBtn: document.getElementById("addFromDetailBtn"),

  // Cotización
  quoteBackdrop: document.getElementById("quoteBackdrop"),
  openQuoteTopBtn: document.getElementById("openQuoteTopBtn"),
  navQuoteBtn: document.getElementById("navQuoteBtn"),
  closeQuoteBtn: document.getElementById("closeQuoteBtn"),
  quoteItemsList: document.getElementById("quoteItemsList"),
  quoteTotalUnits: document.getElementById("quoteTotalUnits"),
  clientNameInput: document.getElementById("clientNameInput"),
  clearQuoteBtn: document.getElementById("clearQuoteBtn"),
  sendWhatsAppBtn: document.getElementById("sendWhatsAppBtn"),

  // Navegación inferior
  navCatalogBtn: document.getElementById("navCatalogBtn"),
  navSearchBtn: document.getElementById("navSearchBtn")
};

function renderCategoryChips() {
  els.categoryChips.innerHTML = CATEGORIES.map((cat) => {
    const activeClass = state.selectedCategory === cat ? "active" : "";
    return `<button type="button" class="chip ${activeClass}" data-category="${cat}" role="tab" aria-selected="${state.selectedCategory === cat}">${cat}</button>`;
  }).join("");
}

function getFilteredProducts() {
  const q = state.searchQuery.trim().toLowerCase();
  return PRODUCTS.filter((item) => {
    const matchCategory =
      state.selectedCategory === "Todos" || item.category === state.selectedCategory;
    const matchText =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q) ||
      item.unit.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchCategory && matchText;
  });
}

function renderCatalog() {
  const list = getFilteredProducts();
  const hasFilters = state.selectedCategory !== "Todos" || state.searchQuery.trim() !== "";
  els.resetFiltersBtn.hidden = !hasFilters;

  els.resultsCount.textContent =
    list.length === 1 ? "1 insumo encontrado" : `${list.length} insumos disponibles`;

  if (!list.length) {
    els.catalogGrid.innerHTML = `
      <div class="empty-state">
        <strong>No encontramos insumos con ese filtro</strong>
        <p>Probá con otro término o limpiá los filtros activos.</p>
      </div>
    `;
    return;
  }

  els.catalogGrid.innerHTML = list
    .map(
      (item) => `
      <article class="product-card-3d" data-id="${item.id}">
        <div class="product-inner">
          <div class="product-media" data-action="detail" data-id="${item.id}">
            <img
              src="${getProductImageSrc(item)}"
              data-fallback="${item.image}"
              alt="${item.name}"
              loading="lazy"
            />
            <div class="product-overlay-text">
              <div class="overlay-top-row">
                <span class="overlay-cat">${item.category}</span>
                <span class="overlay-code">${item.code}</span>
              </div>
              <h3 class="overlay-title">${item.name}</h3>
            </div>
          </div>

          <div class="product-body">
            <div class="product-meta">
              <span>${item.unit}</span>
              <span class="stock-pill">${item.stock}</span>
            </div>
            <div class="product-actions">
              <button type="button" class="detail-btn" data-action="detail" data-id="${item.id}">
                Ver ficha
              </button>
              <button type="button" class="add-btn" data-action="add" data-id="${item.id}">
                + Cotizar
              </button>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  // Si una foto local todavía no fue subida a la carpeta img/, cae automáticamente al respaldo
  els.catalogGrid.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        if (img.dataset.fallback && img.src !== img.dataset.fallback) {
          img.src = img.dataset.fallback;
        }
      },
      { once: true }
    );
  });
}

function addToQuote(productId, qtyToAdd = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.quote.find((entry) => entry.product.id === productId);
  if (existing) {
    existing.qty += qtyToAdd;
  } else {
    state.quote.push({ product, qty: qtyToAdd });
  }
  updateQuoteBadges();
}

function updateQuoteItemQty(productId, delta) {
  const idx = state.quote.findIndex((entry) => entry.product.id === productId);
  if (idx === -1) return;

  state.quote[idx].qty += delta;
  if (state.quote[idx].qty <= 0) {
    state.quote.splice(idx, 1);
  }
  updateQuoteBadges();
  renderQuoteModal();
}

function updateQuoteBadges() {
  const distinctCount = state.quote.length;
  els.topQuoteCount.textContent = String(distinctCount);
  els.bottomQuoteCount.textContent = String(distinctCount);
}

function openDetailModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.activeDetailProduct = product;
  state.detailQty = 1;

  els.detailImg.onerror = () => {
    els.detailImg.onerror = null;
    els.detailImg.src = product.image;
  };
  els.detailImg.src = getProductImageSrc(product);
  els.detailImg.alt = product.name;
  els.detailCategory.textContent = product.category;
  els.detailTitle.textContent = product.name;
  els.detailCode.textContent = `Código: ${product.code}`;
  els.detailUnit.textContent = product.unit;
  els.detailStock.textContent = product.stock;
  els.detailDesc.textContent = product.description;
  els.detailQtyValue.textContent = "1";

  els.detailBackdrop.hidden = false;
}

function closeDetailModal() {
  els.detailBackdrop.hidden = true;
  state.activeDetailProduct = null;
}

function openQuoteModal() {
  renderQuoteModal();
  els.quoteBackdrop.hidden = false;
}

function closeQuoteModal() {
  els.quoteBackdrop.hidden = true;
}

function renderQuoteModal() {
  if (!state.quote.length) {
    els.quoteItemsList.innerHTML = `
      <div class="empty-state">
        <strong>Tu lista de cotización está vacía</strong>
        <p>Sumá insumos desde el catálogo para armar el pedido.</p>
      </div>
    `;
    els.quoteTotalUnits.textContent = "0";
    els.sendWhatsAppBtn.disabled = true;
    els.sendWhatsAppBtn.style.opacity = "0.55";
    return;
  }

  els.sendWhatsAppBtn.disabled = false;
  els.sendWhatsAppBtn.style.opacity = "1";

  const totalQty = state.quote.reduce((acc, item) => acc + item.qty, 0);
  els.quoteTotalUnits.textContent = `${state.quote.length} ítems (${totalQty} unidades/packs)`;

  els.quoteItemsList.innerHTML = state.quote
    .map(
      (entry) => `
      <div class="quote-item">
        <div class="quote-item-info">
          <strong>${entry.product.name}</strong>
          <span>${entry.product.code} · ${entry.product.unit}</span>
        </div>
        <div class="quote-item-controls">
          <button type="button" class="mini-btn" data-quote-delta="-1" data-id="${entry.product.id}">−</button>
          <span><strong>${entry.qty}</strong></span>
          <button type="button" class="mini-btn" data-quote-delta="1" data-id="${entry.product.id}">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function sendQuoteViaWhatsApp() {
  if (!state.quote.length) return;

  const client = els.clientNameInput.value.trim();
  const lines = [
    "Hola *PARAGUAY-MEDICAL*, solicito cotización de los siguientes insumos:",
    client ? `Institución / Contacto: *${client}*` : "",
    ""
  ].filter(Boolean);

  state.quote.forEach((entry, index) => {
    lines.push(
      `${index + 1}. *${entry.product.name}* (${entry.product.code}) — Cant: *${entry.qty}* [${entry.product.unit}]`
    );
  });

  const text = encodeURIComponent(lines.join("\n"));
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// Eventos
els.categoryChips.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  state.selectedCategory = btn.dataset.category;
  renderCategoryChips();
  renderCatalog();
});

els.searchInput.addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  els.clearSearchBtn.hidden = state.searchQuery.length === 0;
  renderCatalog();
});

els.clearSearchBtn.addEventListener("click", () => {
  els.searchInput.value = "";
  state.searchQuery = "";
  els.clearSearchBtn.hidden = true;
  renderCatalog();
  els.searchInput.focus();
});

els.resetFiltersBtn.addEventListener("click", () => {
  state.selectedCategory = "Todos";
  state.searchQuery = "";
  els.searchInput.value = "";
  els.clearSearchBtn.hidden = true;
  renderCategoryChips();
  renderCatalog();
});

els.catalogGrid.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-action]");
  if (!trigger) return;
  const { action, id } = trigger.dataset;

  if (action === "detail") {
    openDetailModal(id);
  } else if (action === "add") {
    addToQuote(id, 1);
    const prevText = trigger.textContent;
    trigger.textContent = "Agregado ✓";
    setTimeout(() => {
      trigger.textContent = prevText;
    }, 850);
  }
});

// Detalle modal
els.closeDetailBtn.addEventListener("click", closeDetailModal);
els.detailBackdrop.addEventListener("click", (e) => {
  if (e.target === els.detailBackdrop) closeDetailModal();
});

els.detailMinusBtn.addEventListener("click", () => {
  if (state.detailQty > 1) {
    state.detailQty -= 1;
    els.detailQtyValue.textContent = String(state.detailQty);
  }
});

els.detailPlusBtn.addEventListener("click", () => {
  state.detailQty += 1;
  els.detailQtyValue.textContent = String(state.detailQty);
});

els.addFromDetailBtn.addEventListener("click", () => {
  if (!state.activeDetailProduct) return;
  addToQuote(state.activeDetailProduct.id, state.detailQty);
  closeDetailModal();
  openQuoteModal();
});

// Cotización modal
els.openQuoteTopBtn.addEventListener("click", openQuoteModal);
els.navQuoteBtn.addEventListener("click", openQuoteModal);
els.closeQuoteBtn.addEventListener("click", closeQuoteModal);
els.quoteBackdrop.addEventListener("click", (e) => {
  if (e.target === els.quoteBackdrop) closeQuoteModal();
});

els.quoteItemsList.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-quote-delta]");
  if (!btn) return;
  updateQuoteItemQty(btn.dataset.id, Number(btn.dataset.quoteDelta));
});

els.clearQuoteBtn.addEventListener("click", () => {
  state.quote = [];
  updateQuoteBadges();
  renderQuoteModal();
});

els.sendWhatsAppBtn.addEventListener("click", sendQuoteViaWhatsApp);

// Navegación inferior
els.navCatalogBtn.addEventListener("click", () => {
  els.navCatalogBtn.classList.add("active");
  els.navSearchBtn.classList.remove("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

els.navSearchBtn.addEventListener("click", () => {
  els.navSearchBtn.classList.add("active");
  els.navCatalogBtn.classList.remove("active");
  els.searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => els.searchInput.focus(), 250);
});

// Inicialización
renderCategoryChips();
renderCatalog();
updateQuoteBadges();wwwwww