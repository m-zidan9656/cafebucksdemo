// =====================================================
// CAFE BUCKS — menu.js
// Full menu data, rendering, search, cart, WhatsApp checkout
// =====================================================

// ── Menu Data ────────────────────────────────────────
const MENU = [
  {
    id: 'momos',
    name: 'Momos',
    icon: '🥟',
    items: [
      { id: 'momo-steamed',   name: 'Steamed Momo',      variants: { Veg: 109, Paneer: 119, Chicken: 119 }, emoji: '🥟' },
      { id: 'momo-fried',     name: 'Fried Momo',        variants: { Veg: 109, Paneer: 119, Chicken: 119 }, emoji: '🥟' },
      { id: 'momo-periperi',  name: 'Peri Peri Momo',    variants: { Veg: 119, Paneer: 129, Chicken: 129 }, emoji: '🌶️' },
      { id: 'momo-schezwan',  name: 'Schezwan Momo',     variants: { Veg: 139, Paneer: 149, Chicken: 149 }, emoji: '🥡' },
      { id: 'momo-dynamite',  name: 'Dynamite Momo',     variants: { Veg: 149, Paneer: 159, Chicken: 159 }, emoji: '💥' },
      { id: 'momo-thai',      name: 'Thai Honey Momo',   variants: { Veg: 149, Paneer: 159, Chicken: 159 }, emoji: '🍯' },
      { id: 'momo-lemon',     name: 'Lemon Pepper Momo', variants: { Veg: 149, Paneer: 159, Chicken: 159 }, emoji: '🍋' },
      { id: 'momo-creamy',    name: 'Creamy Momo',       variants: { Veg: 159, Paneer: 169, Chicken: 169 }, emoji: '🤍' },
      { id: 'momo-kanthari',  name: 'Kanthari Momo',     variants: { Veg: 149, Paneer: 159, Chicken: 159 }, emoji: '🌿' },
      { id: 'momo-platter',   name: 'Platter Momo',      variants: { Veg: 169, Paneer: 179, Chicken: 179 }, emoji: '🍽️' },
    ],
    customizations: ['variant', 'addons']
  },
  {
    id: 'fried',
    name: 'Fried Items',
    icon: '🍗',
    items: [
      { id: 'fried-full',    name: 'Fried Chicken 10 pcs (Full)',  price: 500, emoji: '🍗' },
      { id: 'fried-half',    name: 'Fried Chicken 5 pcs (Half)',   price: 260, emoji: '🍗' },
      { id: 'fried-2pc',     name: 'Fried Chicken 2 pcs',          price: 120, emoji: '🍗' },
      { id: 'fried-1pc',     name: 'Fried Chicken 1 pc',           price: 70,  emoji: '🍗' },
      { id: 'fried-strips',  name: 'Chicken Strips (5 pcs)',       price: 200, emoji: '🍟' },
      { id: 'fried-nuggets', name: 'Chicken Nuggets (6 pcs)',      price: 130, emoji: '🍟' },
      { id: 'fried-pops',    name: 'Chicken Pops (25 pcs)',        price: 160, emoji: '🍿' },
    ],
    customizations: ['addons']
  },
  {
    id: 'burger',
    name: 'Burgers',
    icon: '🍔',
    items: [
      { id: 'burger-crispy', name: 'Crispy Chicken Burger', price: 149, emoji: '🍔' },
      { id: 'burger-jumbo',  name: 'Jumbo Chicken Burger',  price: 179, emoji: '🍔' },
      { id: 'burger-veg',    name: 'Veg Burger',            price: 100, emoji: '🥗' },
    ],
    customizations: ['addons']
  },
  {
    id: 'sandwich',
    name: 'Sandwiches',
    icon: '🥪',
    items: [
      { id: 'sand-veg',     name: 'Veg Sandwich',                price: 100, emoji: '🥪' },
      { id: 'sand-chicken', name: 'Chicken Sandwich',            price: 139, emoji: '🥪' },
      { id: 'sand-club',    name: 'Special Club Chicken Sandwich', price: 159, emoji: '🥪' },
      { id: 'sand-wrap-v',  name: 'Wrap Veg Sandwich',           price: 100, emoji: '🌯' },
      { id: 'sand-wrap-c',  name: 'Wrap Chicken Sandwich',       price: 130, emoji: '🌯' },
    ],
    customizations: ['addons']
  },
  {
    id: 'bits',
    name: 'Bits & Fries',
    icon: '🍟',
    items: [
      { id: 'bits-fries',        name: 'French Fries',          price: 100, emoji: '🍟' },
      { id: 'bits-periperi',     name: 'Peri Peri Fries',       price: 120, emoji: '🌶️' },
      { id: 'bits-loaded',       name: 'Loaded Chicken Bites',  price: 180, emoji: '🐔' },
      { id: 'bits-loaded-cheese',name: 'Loaded Chicken Cheese', price: 240, emoji: '🧀' },
      { id: 'bits-overloaded',   name: 'OverLoaded',            price: 280, emoji: '💯' },
      { id: 'bits-chicken-cheese',name: 'Chicken Cheese',       price: 280, emoji: '🧀' },
    ],
    customizations: ['addons']
  },
  {
    id: 'coffee',
    name: 'Coffee',
    icon: '☕',
    items: [
      { id: 'coffee-latte',      name: 'Coffee Latte',    price: 70,  emoji: '☕' },
      { id: 'coffee-esp-single', name: 'Espresso Single', price: 70,  emoji: '☕' },
      { id: 'coffee-esp-double', name: 'Espresso Double', price: 100, emoji: '☕' },
      { id: 'coffee-cappuccino', name: 'Cappuccino',      price: 100, emoji: '☕' },
      { id: 'coffee-americano',  name: 'Americano',       price: 100, emoji: '☕' },
      { id: 'coffee-iced-latte', name: 'Iced Latte',      price: 130, emoji: '🧊' },
      { id: 'coffee-parcel',     name: 'Parcel',          price: 30,  emoji: '📦' },
    ],
    customizations: ['sugar']
  },
  {
    id: 'cakes',
    name: 'Cakes',
    icon: '🎂',
    items: [
      { id: 'cake-hazelnut',   name: 'Hazelnut Truffle (500g)',  price: 700, emoji: '🎂' },
      { id: 'cake-choco',      name: 'Choco Velvet (500g)',      price: 600, emoji: '🎂' },
      { id: 'cake-vancho',     name: 'Vancho (500g)',            price: 600, emoji: '🎂' },
      { id: 'cake-lotus',      name: 'Lotus Cheese (Piece)',     price: 200, emoji: '🍰' },
      { id: 'cake-pistachio',  name: 'Pistachio Nutella (Piece)',price: 200, emoji: '🍰' },
      { id: 'cake-truffle',    name: 'Choco Truffle (Piece)',    price: 200, emoji: '🍰' },
    ],
    customizations: []
  },
  {
    id: 'mojito',
    name: 'Mojito',
    icon: '🍹',
    items: [
      { id: 'moj-virgin',  name: 'Virgin Mojito',       price: 110, emoji: '🍹' },
      { id: 'moj-blue',    name: 'Blue Ocean Mojito',   price: 110, emoji: '💙' },
      { id: 'moj-apple',   name: 'Green Apple Mojito',  price: 130, emoji: '🍏' },
      { id: 'moj-wm',      name: 'Watermelon Mojito',   price: 130, emoji: '🍉' },
      { id: 'moj-bubble',  name: 'Bubble Gum Mojito',   price: 130, emoji: '🫧' },
      { id: 'moj-passion', name: 'Passion Fruit Mojito',price: 130, emoji: '🌸' },
    ],
    customizations: ['sugar']
  },
  {
    id: 'shakes',
    name: 'Shakes',
    icon: '🥤',
    items: [
      { id: 'shake-sharjah', name: 'Sharjah Shake', price: 109, emoji: '🥤' },
      { id: 'shake-chikoo',  name: 'Chikoo Shake',  price: 109, emoji: '🥤' },
      { id: 'shake-mango',   name: 'Mango Shake',   price: 109, emoji: '🥭' },
      { id: 'shake-avocado', name: 'Avocado Shake', price: 129, emoji: '🥑' },
    ],
    customizations: ['sugar']
  },
  {
    id: 'icecream-shakes',
    name: 'Ice Cream Shakes',
    icon: '🍦',
    items: [
      { id: 'ics-jackfruit',  name: 'Jackfruit Ice Cream Shake',  price: 129, emoji: '🍦' },
      { id: 'ics-vanilla',    name: 'Vanilla Punch',              price: 129, emoji: '🍦' },
      { id: 'ics-strawberry', name: 'Strawberry Cream Shake',     price: 129, emoji: '🍓' },
      { id: 'ics-mango',      name: 'Mango Creamy Shake',         price: 139, emoji: '🥭' },
      { id: 'ics-tender',     name: 'Tender Creamy Shake',        price: 149, emoji: '🥥' },
    ],
    customizations: ['sugar']
  },
  {
    id: 'signature-shakes',
    name: 'Signature Shakes',
    icon: '⭐',
    items: [
      { id: 'sig-cashew',    name: 'Cashew Shake',       price: 149, emoji: '🥜' },
      { id: 'sig-brownie',   name: 'Brownie Cream Shake',price: 139, emoji: '🍫' },
      { id: 'sig-oreo',      name: 'Oreo Peanut Shake',  price: 139, emoji: '🍪' },
      { id: 'sig-lailam',    name: 'Laila Majnu',         price: 149, emoji: '❤️' },
      { id: 'sig-fig',       name: 'Fig & Honey Shake',  price: 149, emoji: '🍯' },
      { id: 'sig-protein',   name: 'Protein Shake',      price: 159, emoji: '💪' },
    ],
    customizations: ['sugar']
  },
  {
    id: 'bubble-tea',
    name: 'Bubble Tea',
    icon: '🧋',
    items: [
      { id: 'bt-taro',    name: 'Taro Bubble Tea',    price: 139, emoji: '🧋' },
      { id: 'bt-matcha',  name: 'Matcha Bubble Tea',  price: 139, emoji: '🍵' },
      { id: 'bt-thai',    name: 'Thai Tea',            price: 139, emoji: '🧋' },
      { id: 'bt-coffee',  name: 'Coffee Creamy Bubble',price: 139, emoji: '☕' },
    ],
    customizations: ['sugar']
  },
  {
    id: 'smoothie',
    name: 'Smoothies',
    icon: '🥤',
    items: [
      { id: 'sm-mango',      name: 'Mango Smoothie',      price: 119, emoji: '🥭' },
      { id: 'sm-blueberry',  name: 'Blueberry Smoothie',  price: 119, emoji: '🫐' },
      { id: 'sm-kiwi',       name: 'Kiwi Smoothie',       price: 119, emoji: '🥝' },
      { id: 'sm-strawberry', name: 'Strawberry Smoothie', price: 119, emoji: '🍓' },
      { id: 'sm-avocado',    name: 'Avocado Smoothie',    price: 119, emoji: '🥑' },
    ],
    customizations: ['sugar']
  },
  {
    id: 'lassi',
    name: 'Lassi',
    icon: '🥛',
    items: [
      { id: 'lassi-fresh',     name: 'Fresh Lassi',     price: 80,  emoji: '🥛' },
      { id: 'lassi-mango',     name: 'Mango Lassi',     price: 90,  emoji: '🥭' },
      { id: 'lassi-pineapple', name: 'Pineapple Lassi', price: 90,  emoji: '🍍' },
    ],
    customizations: ['sugar']
  },
  {
    id: 'tea',
    name: 'Tea',
    icon: '🍵',
    items: [
      { id: 'tea-irani',        name: 'Irani Tea',           price: 25, emoji: '🍵' },
      { id: 'tea-masala',       name: 'Masala Tea',          price: 25, emoji: '🍵' },
      { id: 'tea-magic',        name: 'Magic Tea',           price: 25, emoji: '✨' },
      { id: 'tea-plain',        name: 'Tea',                 price: 15, emoji: '🍵' },
      { id: 'tea-elakka-black', name: 'Elakka Black Tea',    price: 20, emoji: '🍵' },
      { id: 'tea-elakka',       name: 'Elakka Tea',          price: 25, emoji: '🍵' },
      { id: 'tea-ginger',       name: 'Ginger Tea',          price: 25, emoji: '🌿' },
      { id: 'tea-sharkkara',    name: 'Sharkkara Tea',       price: 25, emoji: '🍵' },
      { id: 'tea-honey',        name: 'Honey Tea',           price: 30, emoji: '🍯' },
      { id: 'tea-lemon',        name: 'Lemon Tea',           price: 20, emoji: '🍋' },
      { id: 'tea-sharkkara-l',  name: 'Sharkkara Lemon Tea', price: 30, emoji: '🍋' },
      { id: 'tea-mint-lemon',   name: 'Mint Lemon Tea',      price: 25, emoji: '🌿' },
      { id: 'tea-honey-lemon',  name: 'Honey Lemon Tea',     price: 30, emoji: '🍯' },
      { id: 'tea-green',        name: 'Green Tea',           price: 25, emoji: '🍵' },
      { id: 'tea-honey-green',  name: 'Honey with Green Tea',price: 30, emoji: '🍯' },
      { id: 'tea-coffee',       name: 'Coffee',              price: 25, emoji: '☕' },
      { id: 'tea-nescafe',      name: 'Nescafe',             price: 30, emoji: '☕' },
      { id: 'tea-honey-coffee', name: 'Honey Coffee',        price: 35, emoji: '🍯' },
      { id: 'tea-black-coffee', name: 'Black Coffee',        price: 20, emoji: '☕' },
      { id: 'tea-honey-black',  name: 'Honey Black Coffee',  price: 30, emoji: '🍯' },
    ],
    customizations: ['sugar']
  },
  {
    id: 'specials',
    name: 'Specials',
    icon: '🌟',
    items: [
      { id: 'spec-kannur', name: 'Kannur Cocktail', price: 109, emoji: '🌟' },
      { id: 'spec-abood',  name: 'Abood',           price: 109, emoji: '✨' },
    ],
    customizations: ['sugar']
  },
  {
    id: 'fruit-salad',
    name: 'Fruit Salad',
    icon: '🥗',
    items: [
      { id: 'fs-normal',  name: 'Fruit Salad Normal',  price: 80,  emoji: '🥗' },
      { id: 'fs-special', name: 'Fruit Salad Special', price: 110, emoji: '🥗' },
    ],
    customizations: []
  },
  {
    id: 'falooda',
    name: 'Falooda',
    icon: '🍧',
    items: [
      { id: 'fal-mini',    name: 'Falooda Mini',    price: 130, emoji: '🍧' },
      { id: 'fal-normal',  name: 'Falooda Normal',  price: 160, emoji: '🍧' },
      { id: 'fal-royal',   name: 'Falooda Royal',   price: 185, emoji: '👑' },
      { id: 'fal-special', name: 'Falooda Special', price: 210, emoji: '⭐' },
    ],
    customizations: ['sugar']
  },
  {
    id: 'puttu',
    name: 'Puttu Ice Cream',
    icon: '🍨',
    items: [
      { id: 'puttu-ic', name: 'Puttu Ice Cream', price: 319, emoji: '🍨' },
    ],
    customizations: []
  },
  {
    id: 'fruit-pans',
    name: 'Fruit Pans',
    icon: '🍱',
    items: [
      { id: 'fp-fruits', name: 'Fruits Pans', price: 140, emoji: '🍱' },
    ],
    customizations: []
  },
  {
    id: 'hot',
    name: 'Hot Drinks',
    icon: '🫖',
    items: [
      { id: 'hot-chocolate', name: 'Hot Chocolate', price: 60, emoji: '🍫' },
      { id: 'hot-badam',     name: 'Hot Badam',     price: 50, emoji: '🌰' },
      { id: 'hot-horlicks',  name: 'Horlicks',      price: 25, emoji: '🥛' },
      { id: 'hot-boost',     name: 'Boost',         price: 25, emoji: '⚡' },
    ],
    customizations: ['sugar']
  },
];

// ── Cart State ────────────────────────────────────────
let cart = [];

function loadCart() {
  try { cart = JSON.parse(localStorage.getItem('cafebucks_cart') || '[]'); } catch { cart = []; }
}

function saveCart() {
  localStorage.setItem('cafebucks_cart', JSON.stringify(cart));
  window.dispatchEvent(new Event('cart-updated'));
  updateCartUI();
}

loadCart();

// ── Render Menu ───────────────────────────────────────
function renderMenu() {
  const container = document.getElementById('menu-container');
  const tabsEl    = document.getElementById('category-tabs');
  if (!container || !tabsEl) return;

  // Build tabs
  MENU.forEach((cat, i) => {
    const tab = document.createElement('button');
    tab.className = `cat-tab${i === 0 ? ' active' : ''}`;
    tab.dataset.catId = cat.id;
    tab.textContent = `${cat.icon} ${cat.name}`;
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const section = document.getElementById(`cat-${cat.id}`);
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    tabsEl.appendChild(tab);
  });

  // Build category sections
  MENU.forEach(cat => {
    const section = document.createElement('section');
    section.className = 'menu-category';
    section.id = `cat-${cat.id}`;

    section.innerHTML = `
      <div class="menu-category-header">
        <span style="font-size:1.8rem">${cat.icon}</span>
        <h2 class="menu-category-title">${cat.name}</h2>
        <div class="menu-category-line"></div>
      </div>
      <div class="menu-grid" id="grid-${cat.id}"></div>
    `;

    const grid = section.querySelector(`#grid-${cat.id}`);

    cat.items.forEach(item => {
      const card = buildItemCard(item, cat);
      grid.appendChild(card);
    });

    container.appendChild(section);
  });
}

function buildItemCard(item, cat) {
  const card = document.createElement('div');
  card.className = 'menu-item-card';
  card.dataset.name = item.name.toLowerCase();
  card.dataset.cat = cat.id;

  const priceHTML = item.variants
    ? `<div class="menu-item-price-variants">
        ${Object.entries(item.variants).map(([v, p]) =>
          `<span class="price-tag">${v} ₹${p}</span>`
        ).join('')}
       </div>`
    : `<span class="menu-item-price">₹${item.price}</span>`;

  card.innerHTML = `
    <div class="menu-item-img-placeholder">${item.emoji}</div>
    <div class="menu-item-body">
      <div class="menu-item-name">${item.name}</div>
      <div class="menu-item-price-wrap">${priceHTML}</div>
    </div>
    <div class="menu-item-footer">
      <button class="add-btn" data-item-id="${item.id}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        ${item.variants ? 'Select Variant' : 'Add to Cart'}
      </button>
    </div>
  `;

  const addBtn = card.querySelector('.add-btn');
  addBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (item.variants) {
      openModal(item, cat);
    } else {
      addItemToCart(item, null, 1);
      
      // Visual feedback on button
      const origHTML = addBtn.innerHTML;
      addBtn.innerHTML = `✓ Added!`;
      addBtn.style.background = 'var(--color-success, #27ae60)';
      addBtn.style.borderColor = 'var(--color-success, #27ae60)';
      addBtn.style.color = '#ffffff';
      setTimeout(() => {
        addBtn.innerHTML = origHTML;
        addBtn.style.background = '';
        addBtn.style.borderColor = '';
        addBtn.style.color = '';
      }, 1000);
    }
  });

  return card;
}

// ── Search ────────────────────────────────────────────
function initSearch() {
  const input = document.getElementById('menu-search');
  const clearBtn = document.getElementById('search-clear');
  const noResults = document.getElementById('no-results');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    clearBtn.classList.toggle('show', q.length > 0);
    let anyVisible = false;

    document.querySelectorAll('.menu-item-card').forEach(card => {
      const name = card.dataset.name;
      const match = q === '' || name.includes(q);
      card.style.display = match ? '' : 'none';
      if (match) anyVisible = true;
    });

    document.querySelectorAll('.menu-category').forEach(sec => {
      const hasVisible = [...sec.querySelectorAll('.menu-item-card')]
        .some(c => c.style.display !== 'none');
      sec.style.display = (q === '' || hasVisible) ? '' : 'none';
    });

    noResults.style.display = (q !== '' && !anyVisible) ? 'block' : 'none';
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.classList.remove('show');
    document.querySelectorAll('.menu-item-card, .menu-category').forEach(el => el.style.display = '');
    noResults.style.display = 'none';
    input.focus();
  });
}

// ── Customization Modal ───────────────────────────────
let currentItem = null;
let currentCat  = null;
let selectedVariant = null;
let modalQty = 1;

function openModal(item, cat) {
  currentItem = item;
  currentCat  = cat;
  modalQty    = 1;
  selectedVariant = item.variants ? Object.keys(item.variants)[0] : null;

  const overlay = document.getElementById('modal-overlay');
  const modal   = overlay.querySelector('.modal-sheet');

  // Title & base price
  modal.querySelector('#modal-title').textContent = item.name;

  // Variant section
  const variantSection = modal.querySelector('#modal-variants');
  if (item.variants) {
    variantSection.style.display = '';
    const pills = variantSection.querySelector('.option-pills');
    pills.innerHTML = '';
    Object.keys(item.variants).forEach((v, i) => {
      const pill = document.createElement('button');
      pill.className = `option-pill${i === 0 ? ' selected' : ''}`;
      pill.textContent = `${v} — ₹${item.variants[v]}`;
      pill.addEventListener('click', () => {
        variantSection.querySelectorAll('.option-pill').forEach(p => p.classList.remove('selected'));
        pill.classList.add('selected');
        selectedVariant = v;
        updateModalTotal();
      });
      pills.appendChild(pill);
    });
  } else {
    variantSection.style.display = 'none';
  }


  // Qty
  modal.querySelector('#modal-qty').textContent = modalQty;
  updateModalTotal();

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateModalTotal() {
  const overlay = document.getElementById('modal-overlay');
  const price = getItemPrice(currentItem, selectedVariant);
  overlay.querySelector('#modal-price').textContent = `₹${price}`;
  overlay.querySelector('#modal-total-val').textContent = `₹${price * modalQty}`;
}

function getItemPrice(item, variant) {
  if (item.variants && variant) return item.variants[variant];
  return item.price;
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function addItemToCart(item, variant = null, qty = 1) {
  if (!item) return;

  const price = getItemPrice(item, variant);
  const cartKey = `${item.id}_${variant || 'default'}`;

  const existing = cart.find(c => c.key === cartKey);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      key: cartKey,
      id: item.id,
      name: item.name,
      variant: variant || null,
      price: price,
      qty: qty,
      emoji: item.emoji || '🍽️',
      note: ''
    });
  }

  saveCart();
  showToast(`${item.name}${variant ? ' (' + variant + ')' : ''} added to cart!`);
}

function addToCart() {
  if (!currentItem) return;
  addItemToCart(currentItem, selectedVariant, modalQty);
  closeModal();
}

// Modal buttons
document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

document.getElementById('modal-close')?.addEventListener('click', closeModal);

document.getElementById('modal-qty-minus')?.addEventListener('click', () => {
  if (modalQty > 1) { modalQty--; document.getElementById('modal-qty').textContent = modalQty; updateModalTotal(); }
});

document.getElementById('modal-qty-plus')?.addEventListener('click', () => {
  modalQty++;
  document.getElementById('modal-qty').textContent = modalQty;
  updateModalTotal();
});

document.getElementById('modal-add-btn')?.addEventListener('click', addToCart);

// ── Cart UI ───────────────────────────────────────────
function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // All count badges
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.classList.toggle('hidden', count === 0);
    if (count > 0) { el.classList.add('bump'); setTimeout(() => el.classList.remove('bump'), 400); }
  });

  // Sticky bottom bar (mobile)
  const stickyBar = document.getElementById('sticky-cart-bar');
  if (stickyBar) {
    stickyBar.classList.toggle('show', count > 0);
    const countEl = stickyBar.querySelector('.sticky-cart-count');
    const totalEl = stickyBar.querySelector('.sticky-cart-total');
    if (countEl) countEl.textContent = `${count} item${count !== 1 ? 's' : ''}`;
    if (totalEl) totalEl.textContent = `₹${total}`;
  }

  renderCartItems();
  renderCartSubtotal();
}

function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function renderCartItems() {
  const cartBody = document.getElementById('cart-body');
  const cartEmpty = document.getElementById('cart-empty');
  if (!cartBody) return;

  cartBody.innerHTML = '';

  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.style.display = 'flex';
    return;
  }
  if (cartEmpty) cartEmpty.style.display = 'none';

  cart.forEach((item, idx) => {
    const variantStr = item.variant ? `(${escapeHTML(item.variant)})` : '';

    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-name">${item.emoji} ${escapeHTML(item.name)} ${variantStr ? `<span style="font-weight:400;color:#7A6757;font-size:0.82rem">${variantStr}</span>` : ''}</div>
        <div class="cart-item-stepper">
          <button class="cart-qty-minus" data-idx="${idx}">−</button>
          <span class="cart-item-qty">${item.qty}</span>
          <button class="cart-qty-plus" data-idx="${idx}">+</button>
        </div>
        <textarea
          class="cart-item-note"
          data-idx="${idx}"
          placeholder="Special instructions for this item…"
          rows="2"
        >${escapeHTML(item.note || '')}</textarea>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:var(--sp-2);flex-shrink:0">
        <div class="cart-item-price">₹${item.price * item.qty}</div>
        <button class="cart-remove" data-idx="${idx}">🗑 Remove</button>
      </div>
    `;
    cartBody.appendChild(row);
  });

  // Quantity controls
  cartBody.querySelectorAll('.cart-qty-minus').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.idx;
    if (cart[i].qty > 1) { cart[i].qty--; saveCart(); } else removeCartItem(i);
  }));
  cartBody.querySelectorAll('.cart-qty-plus').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.idx; cart[i].qty++; saveCart();
  }));

  // Remove buttons
  cartBody.querySelectorAll('.cart-remove').forEach(b => b.addEventListener('click', () => {
    removeCartItem(+b.dataset.idx);
  }));

  // Notes — save on change (no re-render needed)
  cartBody.querySelectorAll('.cart-item-note').forEach(ta => {
    ta.addEventListener('input', () => {
      const i = +ta.dataset.idx;
      if (cart[i]) {
        cart[i].note = ta.value;
        localStorage.setItem('cafebucks_cart', JSON.stringify(cart));
      }
    });
  });
}

function removeCartItem(idx) {
  cart.splice(idx, 1);
  saveCart();
}

function renderCartSubtotal() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const el = document.getElementById('cart-subtotal-val');
  if (el) el.textContent = `₹${total}`;
}

// ── Cart Drawer ───────────────────────────────────────
function openCart() {
  document.getElementById('cart-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
  updateCartUI();
}

function closeCart() {
  document.getElementById('cart-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('cart-overlay')?.addEventListener('click', (e) => {
  if (e.target === document.getElementById('cart-overlay')) closeCart();
});

document.getElementById('cart-close')?.addEventListener('click', closeCart);
document.getElementById('sticky-view-cart')?.addEventListener('click', openCart);
document.getElementById('sticky-cart-bar')?.addEventListener('click', openCart);

// ── Cart Checkout — Fulfillment ───────────────────────
let fulfillmentType = 'takeaway';

document.querySelectorAll('.fulfillment-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    fulfillmentType = btn.dataset.type;
    document.querySelectorAll('.fulfillment-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const addrWrap = document.getElementById('delivery-address-wrap');
    if (addrWrap) addrWrap.style.display = fulfillmentType === 'delivery' ? 'block' : 'none';
  });
});

// ── WhatsApp Checkout ─────────────────────────────────
document.getElementById('place-order-btn')?.addEventListener('click', () => {
  if (cart.length === 0) return showToast('Your cart is empty!');

  const phone  = document.getElementById('checkout-phone')?.value.trim();
  const addr   = document.getElementById('checkout-address')?.value.trim();
  const name   = document.getElementById('checkout-name')?.value.trim();

  if (!phone) return showToast('Please enter your mobile number.');
  if (fulfillmentType === 'delivery' && !addr) return showToast('Please enter your delivery address.');

  // Sync any notes typed in the currently open cart
  document.querySelectorAll('.cart-item-note').forEach(ta => {
    const i = +ta.dataset.idx;
    if (cart[i]) cart[i].note = ta.value.trim();
  });

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  let lines = ['🛒 *New Order — Cafe Bucks*', ''];
  cart.forEach(item => {
    const variantStr = item.variant ? ` (${item.variant})` : '';
    lines.push(`• ${item.name}${variantStr} × ${item.qty} = ₹${item.price * item.qty}`);
    if (item.note) lines.push(`  📝 _Note: ${item.note}_`);
  });

  lines.push('');
  lines.push(`*Total: ₹${total}*`);
  lines.push('');
  lines.push(`*Fulfillment:* ${fulfillmentType === 'delivery' ? 'Delivery' : 'Takeaway'}`);
  if (name) lines.push(`*Name:* ${name}`);
  lines.push(`*Mobile:* ${phone}`);
  if (fulfillmentType === 'delivery') lines.push(`*Address:* ${addr}`);

  const msg = encodeURIComponent(lines.join('\n'));
  window.open(`https://wa.me/919037244143?text=${msg}`, '_blank');
});

// ── Toast Notification ────────────────────────────────
function showToast(msg) {
  let toast = document.getElementById('cb-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cb-toast';
    toast.style.cssText = `
      position:fixed; bottom:90px; left:50%; transform:translateX(-50%) translateY(20px);
      background:var(--color-primary); color:#fff; padding:12px 24px; border-radius:50px;
      font-size:0.875rem; font-weight:600; z-index:9999; opacity:0;
      transition:all 0.3s ease; white-space:nowrap; box-shadow:var(--shadow-lg);
      pointer-events:none;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 2800);
}

// ── Init ──────────────────────────────────────────────
renderMenu();
initSearch();
updateCartUI();

// Open cart if hash is #cart
if (window.location.hash === '#cart') setTimeout(openCart, 300);
