/* ==========================================================================
   STYLERACK · NEON TEAM — 3D Physics Showcase & Real-Time Cart Engine (v3)
   ShadowCode 2026 Night Edition · Problem Statement #9
   ========================================================================== */

'use strict';

// --------------------------------------------------------------------------
// 1. Clothing Collection Array (12 Garments)
// --------------------------------------------------------------------------
const COLLECTION = [
  {
    id: 'sr-09',
    sku: 'SR-09',
    name: 'Neon Team Monogram Heavy Hoodie',
    category: 'Essentials',
    edition: 'NEON_TEAM',
    priceINR: 14500,
    color: 'Obsidian Black',
    swatch: '#151515',
    material: '520GSM Organic Terry',
    fit: 'Boxy dropped shoulder',
    care: 'Cold wash, dry flat',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pairsWith: ['sr-11', 'sr-10'],
    image: 'assets/images/neon-hoodie.jpg'
  },
  {
    id: 'sr-10',
    sku: 'SR-10',
    name: 'Atelier Technical Shell Parka',
    category: 'Outerwear',
    edition: 'NEON_TEAM',
    priceINR: 28500,
    color: 'Storm Slate',
    swatch: '#43484C',
    material: '3-Layer Matte Ripstop',
    fit: 'Relaxed A-line shell',
    care: 'Cold technical wash',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pairsWith: ['sr-09', 'sr-05'],
    image: 'assets/images/shell-parka.jpg'
  },
  {
    id: 'sr-11',
    sku: 'SR-11',
    name: 'Selvedge Architectural Wide Jeans',
    category: 'Tailoring',
    edition: 'NEON_TEAM',
    priceINR: 18000,
    color: 'Raw Indigo',
    swatch: '#1D283A',
    material: '14.5oz Japanese Selvedge',
    fit: 'High-rise wide leg',
    care: 'Spot clean / cold soak',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pairsWith: ['sr-12', 'sr-09'],
    image: 'assets/images/selvedge-denim.jpg'
  },
  {
    id: 'sr-12',
    sku: 'SR-12',
    name: 'Brushed Mohair Oversized Crewneck',
    category: 'Knitwear',
    edition: 'NEON_TEAM',
    priceINR: 21500,
    color: 'Ash Charcoal',
    swatch: '#4A4947',
    material: '58% Kid Mohair · Merino',
    fit: 'Oversized 7-gauge knit',
    care: 'Dry clean, store flat',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pairsWith: ['sr-05', 'sr-11'],
    image: 'assets/images/mohair-crew.jpg'
  },
  {
    id: 'sr-01',
    sku: 'SR-01',
    name: 'Structured Wool Overcoat',
    category: 'Outerwear',
    edition: 'ARCHIVE',
    priceINR: 24900,
    color: 'Charcoal Melange',
    swatch: '#2C2D30',
    material: '540GSM Virgin Wool',
    fit: 'Double-breasted tailored',
    care: 'Specialist dry clean',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pairsWith: ['sr-03', 'sr-05'],
    image: 'assets/images/overcoat.jpg'
  },
  {
    id: 'sr-02',
    sku: 'SR-02',
    name: 'Boxy Waxed Chore Jacket',
    category: 'Outerwear',
    edition: 'ARCHIVE',
    priceINR: 13800,
    color: 'Raw Olive',
    swatch: '#575B43',
    material: '360GSM Waxed Canvas',
    fit: 'Boxy workwear cut',
    care: 'Spot clean cold',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pairsWith: ['sr-08', 'sr-11'],
    image: 'assets/images/chore-jacket.jpg'
  },
  {
    id: 'sr-03',
    sku: 'SR-03',
    name: 'Ribbed Fisherman Sweater',
    category: 'Knitwear',
    edition: 'ARCHIVE',
    priceINR: 11200,
    color: 'Oatmeal Ecru',
    swatch: '#D5CBB8',
    material: '5-Gauge Combed Merino',
    fit: 'Relaxed dropped shoulder',
    care: 'Hand wash cold',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pairsWith: ['sr-01', 'sr-05'],
    image: 'assets/images/fisherman-knit.jpg'
  },
  {
    id: 'sr-04',
    sku: 'SR-04',
    name: 'Merino Two-Way Zip Cardigan',
    category: 'Knitwear',
    edition: 'ARCHIVE',
    priceINR: 9800,
    color: 'Espresso Brown',
    swatch: '#3B2B26',
    material: '12-Gauge Fine Merino',
    fit: 'Clean stand mock neck',
    care: 'Cold wool cycle',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pairsWith: ['sr-05', 'sr-06'],
    image: 'assets/images/zip-cardigan.jpg'
  },
  {
    id: 'sr-05',
    sku: 'SR-05',
    name: 'Double-Pleated Wide Trousers',
    category: 'Tailoring',
    edition: 'ARCHIVE',
    priceINR: 10900,
    color: 'Slate Black',
    swatch: '#1E2022',
    material: '260GSM Tropical Wool',
    fit: 'High-rise full drape',
    care: 'Dry clean or steam',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pairsWith: ['sr-07', 'sr-12'],
    image: 'assets/images/pleated-trousers.jpg'
  },
  {
    id: 'sr-06',
    sku: 'SR-06',
    name: 'Relaxed Linen Blazer',
    category: 'Tailoring',
    edition: 'ARCHIVE',
    priceINR: 16400,
    color: 'Warm Sand',
    swatch: '#C5B194',
    material: '100% Belgian Flax Linen',
    fit: 'Unstructured soft shoulder',
    care: 'Dry clean only',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pairsWith: ['sr-07', 'sr-05'],
    image: 'assets/images/linen-blazer.jpg'
  },
  {
    id: 'sr-07',
    sku: 'SR-07',
    name: 'Oversized Poplin Shirt',
    category: 'Essentials',
    edition: 'ARCHIVE',
    priceINR: 6800,
    color: 'Optic White',
    swatch: '#F8F8F6',
    material: 'Long-Staple Poplin',
    fit: 'Generous concealed placket',
    care: 'Machine wash 30°C',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pairsWith: ['sr-05', 'sr-06'],
    image: 'assets/images/poplin-shirt.jpg'
  },
  {
    id: 'sr-08',
    sku: 'SR-08',
    name: '300GSM Heavyweight Boxy Tee',
    category: 'Essentials',
    edition: 'ARCHIVE',
    priceINR: 4200,
    color: 'Washed Ash',
    swatch: '#7B7D7B',
    material: '300GSM Organic Jersey',
    fit: 'Boxy cropped rib collar',
    care: 'Cold wash, line dry',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pairsWith: ['sr-02', 'sr-11'],
    image: 'assets/images/boxy-tee.jpg'
  }
];

const SIZE_CHART_CM = [
  { size: 'XS', chest: 110, shoulder: 48, length: 66 },
  { size: 'S',  chest: 116, shoulder: 50, length: 68 },
  { size: 'M',  chest: 122, shoulder: 52, length: 70 },
  { size: 'L',  chest: 128, shoulder: 54, length: 72 },
  { size: 'XL', chest: 134, shoulder: 56, length: 74 }
];

// --------------------------------------------------------------------------
// 2. State
// --------------------------------------------------------------------------
const FREE_SHIPPING_THRESHOLD_INR = 20000;
const FLAT_SHIPPING_INR = 550;
const GST_RATE = 0.12;
const USD_RATE = 84;

let cart = [];
let savedIds = [];
let prevTotals = { total: 0, itemCount: 0 };

const state = {
  stageId: 'sr-09',
  category: 'All',
  search: '',
  sort: 'featured',
  cols: 4,
  currency: 'INR',
  promoCode: null,
  promoRate: 0,
  quickViewId: null,
  quickViewSize: 'M',
  sizeUnit: 'CM'
};

// --------------------------------------------------------------------------
// 3. DOM References
// --------------------------------------------------------------------------
const dom = {
  headerSearchWrap: document.getElementById('headerSearchWrap'),
  searchToggleBtn: document.getElementById('searchToggleBtn'),
  searchInput: document.getElementById('searchInput'),
  currencyToggle: document.getElementById('currencyToggle'),
  currencyLabel: document.getElementById('currencyLabel'),
  savedToggle: document.getElementById('savedToggle'),
  savedCount: document.getElementById('savedCount'),
  savedTabCount: document.getElementById('savedTabCount'),
  openBagBtn: document.getElementById('openBagBtn'),
  headerBagCount: document.getElementById('headerBagCount'),
  headerBagTotal: document.getElementById('headerBagTotal'),

  inspectLeadBtn: document.getElementById('inspectLeadBtn'),

  // Catalog
  categoryFilters: document.getElementById('categoryFilters'),
  sortSelect: document.getElementById('sortSelect'),
  catalogGrid: document.getElementById('catalogGrid'),
  emptyCatalog: document.getElementById('emptyCatalog'),
  emptyResetBtn: document.getElementById('emptyResetBtn'),

  // Bag Drawer
  drawerBackdrop: document.getElementById('drawerBackdrop'),
  bagDrawer: document.getElementById('bagDrawer'),
  closeBagBtn: document.getElementById('closeBagBtn'),
  drawerSubtitle: document.getElementById('drawerSubtitle'),
  shippingMeterText: document.getElementById('shippingMeterText'),
  shippingBarFill: document.getElementById('shippingBarFill'),
  bagItemsContainer: document.getElementById('bagItemsContainer'),
  bagUpsell: document.getElementById('bagUpsell'),
  bagUpsellGrid: document.getElementById('bagUpsellGrid'),
  promoForm: document.getElementById('promoForm'),
  promoInput: document.getElementById('promoInput'),
  promoFeedback: document.getElementById('promoFeedback'),
  discountRow: document.getElementById('discountRow'),
  discountCodeLabel: document.getElementById('discountCodeLabel'),
  removePromoBtn: document.getElementById('removePromoBtn'),
  summarySubtotal: document.getElementById('summarySubtotal'),
  summaryDiscount: document.getElementById('summaryDiscount'),
  summaryShipping: document.getElementById('summaryShipping'),
  summaryTax: document.getElementById('summaryTax'),
  summaryTotal: document.getElementById('summaryTotal'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  clearBagBtn: document.getElementById('clearBagBtn'),

  // Quick View
  quickViewBackdrop: document.getElementById('quickViewBackdrop'),
  closeQuickViewBtn: document.getElementById('closeQuickViewBtn'),
  qvImage: document.getElementById('qvImage'),
  qvSku: document.getElementById('qvSku'),
  qvEditionTag: document.getElementById('qvEditionTag'),
  qvTitle: document.getElementById('qvTitle'),
  qvPrice: document.getElementById('qvPrice'),
  qvColor: document.getElementById('qvColor'),
  qvFabric: document.getElementById('qvFabric'),
  qvFit: document.getElementById('qvFit'),
  qvCare: document.getElementById('qvCare'),
  qvTabDetails: document.getElementById('qvTabDetails'),
  qvTabSizeGuide: document.getElementById('qvTabSizeGuide'),
  qvPanelDetails: document.getElementById('qvPanelDetails'),
  qvPanelSizeGuide: document.getElementById('qvPanelSizeGuide'),
  qvUnitToggle: document.getElementById('qvUnitToggle'),
  qvSizeTableBody: document.getElementById('qvSizeTableBody'),
  qvSizeGrid: document.getElementById('qvSizeGrid'),
  qvAddBtn: document.getElementById('qvAddBtn'),
  qvSaveBtn: document.getElementById('qvSaveBtn'),

  // Receipt
  checkoutBackdrop: document.getElementById('checkoutBackdrop'),
  closeReceiptBtn: document.getElementById('closeReceiptBtn'),
  receiptOrderId: document.getElementById('receiptOrderId'),
  receiptDate: document.getElementById('receiptDate'),
  receiptItems: document.getElementById('receiptItems'),
  receiptTotals: document.getElementById('receiptTotals'),
  receiptDoneBtn: document.getElementById('receiptDoneBtn'),

  toastRegion: document.getElementById('toastRegion')
};

// --------------------------------------------------------------------------
// 5. Formatting, Pricing & Storage Helpers
// --------------------------------------------------------------------------
function formatMoney(amountINR) {
  if (state.currency === 'USD') {
    return '$' + Math.round(amountINR / USD_RATE).toLocaleString('en-US');
  }
  return '₹' + Math.round(amountINR).toLocaleString('en-IN');
}

function animateMoney(el, fromINR, toINR, duration = 240) {
  if (!el) return;
  if (fromINR === toINR) {
    el.textContent = formatMoney(toINR);
    return;
  }
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = formatMoney(fromINR + (toINR - fromINR) * eased);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function getGarmentById(id) {
  return COLLECTION.find(item => item.id === id) || null;
}

function calculateCartTotals() {
  const itemCount = cart.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = cart.reduce((sum, entry) => {
    const g = getGarmentById(entry.id);
    return sum + (g ? g.priceINR * entry.qty : 0);
  }, 0);
  const discount = state.promoRate > 0 ? Math.round(subtotal * state.promoRate) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = subtotal === 0 ? 0 : (afterDiscount >= FREE_SHIPPING_THRESHOLD_INR ? 0 : FLAT_SHIPPING_INR);
  const tax = Math.round(afterDiscount * GST_RATE);
  const total = afterDiscount + shipping + tax;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD_INR - afterDiscount);
  return { itemCount, subtotal, discount, shipping, tax, total, remaining };
}

function persistState() {
  try {
    localStorage.setItem('stylerack_v3_cart', JSON.stringify(cart));
    localStorage.setItem('stylerack_v3_saved', JSON.stringify(savedIds));
  } catch (_) {}
}

function hydrateState() {
  try {
    const c = JSON.parse(localStorage.getItem('stylerack_v3_cart') || '[]');
    const s = JSON.parse(localStorage.getItem('stylerack_v3_saved') || '[]');
    if (Array.isArray(c)) cart = c.filter(e => e && getGarmentById(e.id) && e.qty > 0);
    if (Array.isArray(s)) savedIds = s.filter(id => Boolean(getGarmentById(id)));
  } catch (_) {
    cart = [];
    savedIds = [];
  }
}

// --------------------------------------------------------------------------
// 6. Render <figure> & <figcaption> Catalog Grid
// --------------------------------------------------------------------------
function getFilteredCollection() {
  let items = [...COLLECTION];
  if (state.category === 'Saved') items = items.filter(i => savedIds.includes(i.id));
  else if (state.category === 'Neon Team') items = items.filter(i => i.edition === 'NEON_TEAM');
  else if (state.category !== 'All') items = items.filter(i => i.category === state.category);

  const q = state.search.trim().toLowerCase();
  if (q) {
    items = items.filter(i =>
      i.name.toLowerCase().includes(q) ||
      i.color.toLowerCase().includes(q) ||
      i.material.toLowerCase().includes(q) ||
      i.sku.toLowerCase().includes(q)
    );
  }

  if (state.sort === 'price-asc') items.sort((a, b) => a.priceINR - b.priceINR);
  else if (state.sort === 'price-desc') items.sort((a, b) => b.priceINR - a.priceINR);
  else if (state.sort === 'name-asc') items.sort((a, b) => a.name.localeCompare(b.name));
  return items;
}

function renderCatalog() {
  const items = getFilteredCollection();
  dom.catalogGrid.innerHTML = '';

  if (items.length === 0) {
    dom.emptyCatalog.classList.remove('is-hidden');
    return;
  }
  dom.emptyCatalog.classList.add('is-hidden');

  const frag = document.createDocumentFragment();
  items.forEach(item => {
    const isSaved = savedIds.includes(item.id);
    const fig = document.createElement('figure');
    fig.className = 'garment-card';
    fig.dataset.id = item.id;

    const sizes = item.sizes
      .map(sz => `<button type="button" class="size-pill" data-action="quick-size" data-id="${item.id}" data-size="${sz}">${sz}</button>`)
      .join('');

    const badge = item.edition === 'NEON_TEAM'
      ? `<span class="edition-flag"><span class="volt-dot" aria-hidden="true"></span>NT</span>`
      : '';

    fig.innerHTML = `
      <div class="garment-frame">
        ${badge}
        <button type="button" class="garment-save-btn ${isSaved ? 'is-saved' : ''}" data-action="toggle-save" data-id="${item.id}" aria-label="Save ${item.name}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>
        <img src="${item.image}" alt="${item.name}" class="garment-img" data-action="open-qv" data-id="${item.id}" loading="lazy">
        <div class="quick-size-tray"><div class="tray-sizes">${sizes}</div></div>
      </div>
      <figcaption class="garment-meta">
        <div class="garment-row-top">
          <button type="button" class="garment-name-btn" data-action="open-qv" data-id="${item.id}">${item.name}</button>
          <span class="garment-price">${formatMoney(item.priceINR)}</span>
        </div>
        <span class="garment-color">
          <span class="swatch-dot" style="background:${item.swatch};" aria-hidden="true"></span>
          <span>${item.color}</span>
        </span>
      </figcaption>
    `;
    frag.appendChild(fig);
  });

  dom.catalogGrid.appendChild(frag);
}

// --------------------------------------------------------------------------
// 7. Cart Array & Real-Time Total DOM Updates
// --------------------------------------------------------------------------
function addToCart(id, size = 'M') {
  const g = getGarmentById(id);
  if (!g) return;
  const key = `${id}__${size}`;
  const found = cart.find(e => e.key === key);
  if (found) found.qty += 1;
  else cart.push({ key, id, size, qty: 1 });
  persistState();
  renderCart();
  showToast(`${g.name} (${size})`, g.sku);
}

function updateCartQuantity(key, delta) {
  const idx = cart.findIndex(e => e.key === key);
  if (idx === -1) return;
  const snap = cart.map(e => ({ ...e }));
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    const g = getGarmentById(cart[idx].id);
    cart.splice(idx, 1);
    persistState();
    renderCart();
    showToast(`Removed ${g ? g.name : 'piece'}`, g ? g.sku : '', {
      label: 'Undo',
      onClick: () => { cart = snap; persistState(); renderCart(); }
    });
    return;
  }
  persistState();
  renderCart();
}

function changeCartItemSize(oldKey, newSize) {
  const idx = cart.findIndex(e => e.key === oldKey);
  if (idx === -1) return;
  const entry = cart[idx];
  const newKey = `${entry.id}__${newSize}`;
  if (newKey === oldKey) return;
  const existing = cart.find(e => e.key === newKey);
  if (existing) {
    existing.qty += entry.qty;
    cart.splice(idx, 1);
  } else {
    entry.size = newSize;
    entry.key = newKey;
  }
  persistState();
  renderCart();
}

function removeFromCart(key) {
  const snap = cart.map(e => ({ ...e }));
  const target = cart.find(e => e.key === key);
  const g = target ? getGarmentById(target.id) : null;
  cart = cart.filter(e => e.key !== key);
  persistState();
  renderCart();
  showToast(`Removed ${g ? g.name : 'piece'}`, g ? g.sku : '', {
    label: 'Undo',
    onClick: () => { cart = snap; persistState(); renderCart(); }
  });
}

function clearCart(withUndo = true) {
  const snap = cart.map(e => ({ ...e }));
  cart = [];
  state.promoCode = null;
  state.promoRate = 0;
  dom.promoInput.value = '';
  dom.promoFeedback.classList.add('is-hidden');
  persistState();
  renderCart();
  if (withUndo && snap.length > 0) {
    showToast('Bag cleared', '', {
      label: 'Undo',
      onClick: () => { cart = snap; persistState(); renderCart(); }
    });
  }
}

function renderCart() {
  const totals = calculateCartTotals();

  dom.headerBagCount.textContent = String(totals.itemCount);
  if (totals.itemCount !== prevTotals.itemCount) {
    dom.headerBagCount.classList.remove('is-popping');
    void dom.headerBagCount.offsetWidth;
    dom.headerBagCount.classList.add('is-popping');
  }
  animateMoney(dom.headerBagTotal, prevTotals.total, totals.total);
  animateMoney(dom.summaryTotal, prevTotals.total, totals.total);

  dom.drawerSubtitle.textContent = `${totals.itemCount} ${totals.itemCount === 1 ? 'piece' : 'pieces'}`;

  const pct = totals.subtotal === 0 ? 0 : Math.min(100, Math.round(((FREE_SHIPPING_THRESHOLD_INR - totals.remaining) / FREE_SHIPPING_THRESHOLD_INR) * 100));
  dom.shippingBarFill.style.width = `${pct}%`;
  dom.shippingMeterText.textContent = totals.subtotal === 0
    ? `Free express shipping above ${formatMoney(FREE_SHIPPING_THRESHOLD_INR)}`
    : (totals.remaining === 0 ? 'Complimentary express shipping unlocked' : `${formatMoney(totals.remaining)} away from free shipping`);

  dom.bagItemsContainer.innerHTML = '';
  if (cart.length === 0) {
    dom.bagItemsContainer.innerHTML = `<div class="bag-empty-state">EMPTY BAG</div>`;
  } else {
    const frag = document.createDocumentFragment();
    cart.forEach(entry => {
      const g = getGarmentById(entry.id);
      if (!g) return;
      const opts = g.sizes.map(sz => `<option value="${sz}" ${sz === entry.size ? 'selected' : ''}>${sz}</option>`).join('');
      const row = document.createElement('article');
      row.className = 'bag-item';
      row.innerHTML = `
        <img src="${g.image}" alt="${g.name}" class="bag-item-thumb">
        <div class="bag-item-info">
          <div class="bag-item-top">
            <div>
              <div class="bag-item-name">${g.name}</div>
              <div class="bag-item-meta">${g.sku} · ${g.color}</div>
            </div>
            <span class="bag-item-price">${formatMoney(g.priceINR * entry.qty)}</span>
          </div>
          <div class="bag-item-controls">
            <div class="bag-item-left-ctrls">
              <div class="qty-stepper">
                <button type="button" class="qty-btn" data-cart-action="dec" data-key="${entry.key}">−</button>
                <span class="qty-val">${entry.qty}</span>
                <button type="button" class="qty-btn" data-cart-action="inc" data-key="${entry.key}">+</button>
              </div>
              <select class="bag-size-select" data-cart-action="resize" data-key="${entry.key}">${opts}</select>
            </div>
            <button type="button" class="bag-remove-btn" data-cart-action="remove" data-key="${entry.key}">Remove</button>
          </div>
        </div>
      `;
      frag.appendChild(row);
    });
    dom.bagItemsContainer.appendChild(frag);
  }

  // Pair With Upsells
  const inBag = new Set(cart.map(e => e.id));
  const cands = new Set();
  cart.forEach(e => {
    const g = getGarmentById(e.id);
    if (g && g.pairsWith) g.pairsWith.forEach(p => { if (!inBag.has(p)) cands.add(p); });
  });
  const sugg = [...cands].map(getGarmentById).filter(Boolean).slice(0, 2);
  dom.bagUpsell.classList.toggle('is-hidden', sugg.length === 0);
  if (sugg.length > 0) {
    dom.bagUpsellGrid.innerHTML = sugg.map(item => `
      <div class="upsell-card">
        <img src="${item.image}" alt="${item.name}" class="upsell-thumb">
        <div class="upsell-info">
          <div class="upsell-name">${item.name}</div>
          <div class="upsell-row">
            <span class="upsell-price">${formatMoney(item.priceINR)}</span>
            <button type="button" class="upsell-add" data-upsell-add="${item.id}">+ ADD</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  dom.summarySubtotal.textContent = formatMoney(totals.subtotal);
  dom.discountRow.classList.toggle('is-hidden', totals.discount === 0);
  if (totals.discount > 0) {
    dom.discountCodeLabel.textContent = state.promoCode;
    dom.summaryDiscount.textContent = '−' + formatMoney(totals.discount);
  }
  dom.summaryShipping.textContent = totals.subtotal === 0 ? formatMoney(0) : (totals.shipping === 0 ? 'FREE' : formatMoney(totals.shipping));
  dom.summaryTax.textContent = formatMoney(totals.tax);
  dom.checkoutBtn.disabled = cart.length === 0;
  dom.clearBagBtn.classList.toggle('is-hidden', cart.length === 0);

  prevTotals = { total: totals.total, itemCount: totals.itemCount };
}

// --------------------------------------------------------------------------
// 8. Overlays, Quick View & Saved Items
// --------------------------------------------------------------------------
function syncSavedCounts() {
  dom.savedCount.textContent = String(savedIds.length);
  dom.savedCount.classList.toggle('is-hidden', savedIds.length === 0);
  dom.savedTabCount.textContent = String(savedIds.length);
}

function toggleSaved(id) {
  const g = getGarmentById(id);
  if (!g) return;
  if (savedIds.includes(id)) savedIds = savedIds.filter(x => x !== id);
  else savedIds.push(id);
  persistState();
  syncSavedCounts();
  renderCatalog();
  if (state.quickViewId === id) {
    dom.qvSaveBtn.textContent = savedIds.includes(id) ? '★' : '☆';
  }
}

function openBagDrawer() {
  dom.drawerBackdrop.classList.remove('is-hidden');
  dom.bagDrawer.classList.add('is-open');
  dom.bagDrawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function closeBagDrawer() {
  dom.bagDrawer.classList.remove('is-open');
  dom.bagDrawer.setAttribute('aria-hidden', 'true');
  dom.drawerBackdrop.classList.add('is-hidden');
  document.body.classList.remove('no-scroll');
}

function renderSizeTable() {
  const fmt = cm => state.sizeUnit === 'IN' ? (cm / 2.54).toFixed(1) + '"' : `${cm}`;
  dom.qvUnitToggle.textContent = state.sizeUnit === 'CM' ? 'CM → IN' : 'IN → CM';
  dom.qvSizeTableBody.innerHTML = SIZE_CHART_CM.map(r => `
    <tr class="${r.size === state.quickViewSize ? 'is-active-row' : ''}" data-table-size="${r.size}">
      <td>${r.size}</td><td>${fmt(r.chest)}</td><td>${fmt(r.shoulder)}</td><td>${fmt(r.length)}</td>
    </tr>
  `).join('');
}

function openQuickView(id) {
  const g = getGarmentById(id);
  if (!g) return;
  state.quickViewId = id;
  state.quickViewSize = 'M';

  dom.qvImage.src = g.image;
  dom.qvImage.alt = g.name;
  dom.qvSku.textContent = g.sku;
  dom.qvEditionTag.classList.toggle('is-hidden', g.edition !== 'NEON_TEAM');
  dom.qvTitle.textContent = g.name;
  dom.qvPrice.textContent = formatMoney(g.priceINR);
  dom.qvColor.textContent = g.color;
  dom.qvFabric.textContent = g.material;
  dom.qvFit.textContent = g.fit;
  dom.qvCare.textContent = g.care;

  dom.qvTabDetails.classList.add('is-active');
  dom.qvTabSizeGuide.classList.remove('is-active');
  dom.qvPanelDetails.classList.remove('is-hidden');
  dom.qvPanelSizeGuide.classList.add('is-hidden');

  dom.qvSizeGrid.innerHTML = g.sizes
    .map(sz => `<button type="button" class="qv-size-btn ${sz === state.quickViewSize ? 'is-selected' : ''}" data-qv-size="${sz}">${sz}</button>`)
    .join('');
  renderSizeTable();
  dom.qvSaveBtn.textContent = savedIds.includes(id) ? '★' : '☆';

  dom.quickViewBackdrop.classList.remove('is-hidden');
  dom.quickViewBackdrop.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function closeQuickView() {
  dom.quickViewBackdrop.classList.add('is-hidden');
  dom.quickViewBackdrop.setAttribute('aria-hidden', 'true');
  state.quickViewId = null;
  document.body.classList.remove('no-scroll');
}

function openCheckoutReceipt() {
  if (cart.length === 0) return;
  const t = calculateCartTotals();
  dom.receiptOrderId.textContent = 'SR-NT-' + String(Math.floor(1000 + Math.random() * 9000));
  dom.receiptDate.textContent = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  dom.receiptItems.innerHTML = cart.map(e => {
    const g = getGarmentById(e.id);
    if (!g) return '';
    return `<div class="receipt-line"><div>${g.name} × ${e.qty}<div class="receipt-line-meta">${g.sku} · ${e.size}</div></div><span class="bag-item-price">${formatMoney(g.priceINR * e.qty)}</span></div>`;
  }).join('');
  dom.receiptTotals.innerHTML = `
    <div class="receipt-line"><span>Subtotal</span><span>${formatMoney(t.subtotal)}</span></div>
    ${t.discount > 0 ? `<div class="receipt-line"><span>${state.promoCode}</span><span class="mono-volt">−${formatMoney(t.discount)}</span></div>` : ''}
    <div class="receipt-line"><span>Shipping</span><span>${t.shipping === 0 ? 'FREE' : formatMoney(t.shipping)}</span></div>
    <div class="receipt-line"><span>GST (12%)</span><span>${formatMoney(t.tax)}</span></div>
    <div class="receipt-total-final"><span>Total</span><span>${formatMoney(t.total)}</span></div>
  `;
  closeBagDrawer();
  dom.checkoutBackdrop.classList.remove('is-hidden');
  dom.checkoutBackdrop.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function closeCheckoutReceipt() {
  dom.checkoutBackdrop.classList.add('is-hidden');
  dom.checkoutBackdrop.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function showToast(msg, sku = '', action = null) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `${sku ? `<span class="toast-sku">${sku}</span>` : ''}<span>${msg}</span>`;
  if (action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'toast-undo-btn';
    b.textContent = action.label;
    b.addEventListener('click', () => { action.onClick(); el.remove(); });
    el.appendChild(b);
  }
  dom.toastRegion.appendChild(el);
  setTimeout(() => { if (el.isConnected) el.remove(); }, action ? 4000 : 2200);
}

// --------------------------------------------------------------------------
// 9. Events & Init
// --------------------------------------------------------------------------
function setCategory(cat, scroll = false) {
  state.category = cat;
  document.querySelectorAll('.filter-tab').forEach(b => {
    const active = b.dataset.category === cat;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-selected', String(active));
  });
  renderCatalog();
  if (scroll) {
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function bindEvents() {
  // Minimal Icon Navbar
  dom.searchToggleBtn.addEventListener('click', () => {
    const open = dom.headerSearchWrap.classList.toggle('is-open');
    if (open) dom.searchInput.focus();
  });

  dom.searchInput.addEventListener('input', e => {
    state.search = e.target.value;
    renderCatalog();
  });

  dom.currencyToggle.addEventListener('click', () => {
    state.currency = state.currency === 'INR' ? 'USD' : 'INR';
    dom.currencyLabel.textContent = state.currency === 'INR' ? '₹' : '$';
    renderCatalog();
    prevTotals.total = calculateCartTotals().total;
    renderCart();
  });

  dom.savedToggle.addEventListener('click', () => setCategory('Saved', true));
  dom.openBagBtn.addEventListener('click', openBagDrawer);
  dom.closeBagBtn.addEventListener('click', closeBagDrawer);
  dom.drawerBackdrop.addEventListener('click', closeBagDrawer);

  dom.inspectLeadBtn.addEventListener('click', () => openQuickView('sr-09'));

  // Catalog Filters & Sort
  dom.categoryFilters.addEventListener('click', e => {
    const tab = e.target.closest('.filter-tab');
    if (tab) setCategory(tab.dataset.category, false);
  });

  dom.sortSelect.addEventListener('change', e => {
    state.sort = e.target.value;
    renderCatalog();
  });

  dom.emptyResetBtn.addEventListener('click', () => {
    state.search = '';
    state.sort = 'featured';
    dom.searchInput.value = '';
    dom.sortSelect.value = 'featured';
    setCategory('All', false);
  });

  document.querySelectorAll('.density-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cols = Number(btn.dataset.cols);
      dom.catalogGrid.classList.toggle('cols-4', cols === 4);
      dom.catalogGrid.classList.toggle('cols-2', cols === 2);
      document.querySelectorAll('.density-btn').forEach(b => {
        const a = Number(b.dataset.cols) === cols;
        b.classList.toggle('is-active', a);
        b.setAttribute('aria-pressed', String(a));
      });
    });
  });

  // Catalog Grid Delegation
  dom.catalogGrid.addEventListener('click', e => {
    const t = e.target.closest('[data-action]');
    if (!t) return;
    const { action, id, size } = t.dataset;
    if (action === 'quick-size') addToCart(id, size);
    else if (action === 'toggle-save') toggleSaved(id);
    else if (action === 'open-qv') openQuickView(id);
  });

  // Bag Interactions
  dom.bagItemsContainer.addEventListener('click', e => {
    const b = e.target.closest('[data-cart-action]');
    if (!b) return;
    const { cartAction, key } = b.dataset;
    if (cartAction === 'inc') updateCartQuantity(key, 1);
    else if (cartAction === 'dec') updateCartQuantity(key, -1);
    else if (cartAction === 'remove') removeFromCart(key);
  });

  dom.bagItemsContainer.addEventListener('change', e => {
    const sel = e.target.closest('[data-cart-action="resize"]');
    if (sel) changeCartItemSize(sel.dataset.key, sel.value);
  });

  dom.bagUpsellGrid.addEventListener('click', e => {
    const b = e.target.closest('[data-upsell-add]');
    if (b) addToCart(b.dataset.upsellAdd, 'M');
  });

  dom.promoForm.addEventListener('submit', e => {
    e.preventDefault();
    const code = dom.promoInput.value.trim().toUpperCase();
    dom.promoFeedback.classList.remove('is-hidden', 'is-error', 'is-success');
    if (code === 'NEON15' || code === 'SHADOW15') {
      state.promoCode = code;
      state.promoRate = 0.15;
      dom.promoFeedback.textContent = `${code} — 15% applied`;
      dom.promoFeedback.classList.add('is-success');
      renderCart();
    } else {
      dom.promoFeedback.textContent = 'Try NEON15 or SHADOW15';
      dom.promoFeedback.classList.add('is-error');
    }
  });

  dom.removePromoBtn.addEventListener('click', () => {
    state.promoCode = null;
    state.promoRate = 0;
    dom.promoInput.value = '';
    dom.promoFeedback.classList.add('is-hidden');
    renderCart();
  });

  dom.clearBagBtn.addEventListener('click', () => clearCart(true));
  dom.checkoutBtn.addEventListener('click', openCheckoutReceipt);
  dom.closeReceiptBtn.addEventListener('click', closeCheckoutReceipt);
  dom.receiptDoneBtn.addEventListener('click', () => { clearCart(false); closeCheckoutReceipt(); });

  // Quick View Interactions
  dom.closeQuickViewBtn.addEventListener('click', closeQuickView);
  dom.quickViewBackdrop.addEventListener('click', e => { if (e.target === dom.quickViewBackdrop) closeQuickView(); });

  dom.qvTabDetails.addEventListener('click', () => {
    dom.qvTabDetails.classList.add('is-active');
    dom.qvTabSizeGuide.classList.remove('is-active');
    dom.qvPanelDetails.classList.remove('is-hidden');
    dom.qvPanelSizeGuide.classList.add('is-hidden');
  });

  dom.qvTabSizeGuide.addEventListener('click', () => {
    dom.qvTabSizeGuide.classList.add('is-active');
    dom.qvTabDetails.classList.remove('is-active');
    dom.qvPanelSizeGuide.classList.remove('is-hidden');
    dom.qvPanelDetails.classList.add('is-hidden');
  });

  dom.qvUnitToggle.addEventListener('click', () => {
    state.sizeUnit = state.sizeUnit === 'CM' ? 'IN' : 'CM';
    renderSizeTable();
  });

  dom.qvSizeTableBody.addEventListener('click', e => {
    const tr = e.target.closest('tr[data-table-size]');
    if (!tr) return;
    state.quickViewSize = tr.dataset.tableSize;
    dom.qvSizeGrid.querySelectorAll('.qv-size-btn').forEach(b => b.classList.toggle('is-selected', b.dataset.qvSize === state.quickViewSize));
    renderSizeTable();
  });

  dom.qvSizeGrid.addEventListener('click', e => {
    const b = e.target.closest('[data-qv-size]');
    if (!b) return;
    state.quickViewSize = b.dataset.qvSize;
    dom.qvSizeGrid.querySelectorAll('.qv-size-btn').forEach(x => x.classList.toggle('is-selected', x.dataset.qvSize === state.quickViewSize));
    renderSizeTable();
  });

  dom.qvAddBtn.addEventListener('click', () => {
    if (state.quickViewId) {
      addToCart(state.quickViewId, state.quickViewSize);
      closeQuickView();
    }
  });

  dom.qvSaveBtn.addEventListener('click', () => {
    if (state.quickViewId) toggleSaved(state.quickViewId);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!dom.quickViewBackdrop.classList.contains('is-hidden')) closeQuickView();
      else if (!dom.checkoutBackdrop.classList.contains('is-hidden')) closeCheckoutReceipt();
      else if (dom.bagDrawer.classList.contains('is-open')) closeBagDrawer();
    }
  });
}

function init() {
  hydrateState();
  syncSavedCounts();
  bindEvents();
  renderCatalog();
  renderCart();
}

window.addEventListener('load', init);
