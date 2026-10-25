const productGrid = document.querySelector('#product-grid');
const loadingState = document.querySelector('#loading-state');
const emptyState = document.querySelector('#empty-state');
const resultsLabel = document.querySelector('#results-label');
const searchInput = document.querySelector('#search-input');
const categoryFilters = document.querySelector('#category-filters');
const cartCount = document.querySelector('#cart-count');
const cartItems = document.querySelector('#cart-items');
const emptyCart = document.querySelector('#empty-cart');
const cartFooter = document.querySelector('#cart-footer');
const cartTotal = document.querySelector('#cart-total');
const cartDrawer = document.querySelector('#cart-drawer');
const drawerBackdrop = document.querySelector('#drawer-backdrop');
const cartTrigger = document.querySelector('#cart-trigger');
const closeCartButton = document.querySelector('#close-cart');
const continueShoppingButton = document.querySelector('#continue-shopping');
const clearFiltersButton = document.querySelector('#clear-filters');
const checkoutButton = document.querySelector('#checkout-button');

let products = [];
let selectedCategory = 'All';
let cart = loadCart();

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('shopnest-cart')) || [];
  } catch (error) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem('shopnest-cart', JSON.stringify(cart));
}

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function getFilteredProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();
  productGrid.innerHTML = '';
  loadingState.hidden = true;
  emptyState.hidden = filteredProducts.length > 0;
  productGrid.hidden = filteredProducts.length === 0;

  const searchTerm = searchInput.value.trim();
  resultsLabel.textContent = filteredProducts.length === 0
    ? 'No matching pieces'
    : `${filteredProducts.length} ${filteredProducts.length === 1 ? 'piece' : 'pieces'} to explore`;

  filteredProducts.forEach((product, index) => {
    const productCard = document.createElement('article');
    productCard.className = 'product-card';
    productCard.style.setProperty('--card-delay', `${index * 45}ms`);
    productCard.innerHTML = `
      <div class="product-image-wrap">
        <img class="product-image" src="${product.imageUrl}" alt="${product.name}" loading="lazy">
        <span class="product-category">${product.category}</span>
        <button class="add-button" type="button" data-product-id="${product.id}" aria-label="Add ${product.name} to cart">+</button>
      </div>
      <div class="product-info">
        <div>
          <h3>${product.name}</h3>
          <p class="rating"><span aria-hidden="true">&#9733;</span> ${product.rating}</p>
        </div>
        <div class="price-wrap">
          <strong>${formatPrice(product.price)}</strong>
          <del>${formatPrice(product.originalPrice)}</del>
        </div>
      </div>
    `;
    productGrid.append(productCard);
  });

  if (searchTerm || selectedCategory !== 'All') {
    resultsLabel.textContent = filteredProducts.length === 0
      ? 'No matching pieces'
      : `${filteredProducts.length} ${filteredProducts.length === 1 ? 'piece' : 'pieces'} found`;
  }
}

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartCount.textContent = totalItems;
  cartCount.classList.toggle('has-items', totalItems > 0);
  cartItems.innerHTML = '';
  emptyCart.hidden = cart.length > 0;
  cartFooter.hidden = cart.length === 0;

  cart.forEach((item) => {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <img src="${item.imageUrl}" alt="${item.name}">
      <div class="cart-item-details">
        <div class="cart-item-heading">
          <div>
            <p class="cart-item-category">${item.category}</p>
            <h3>${item.name}</h3>
          </div>
          <button class="remove-button" type="button" data-action="remove" data-product-id="${item.id}">Remove</button>
        </div>
        <div class="cart-item-bottom">
          <div class="quantity-controls" aria-label="Quantity for ${item.name}">
            <button type="button" data-action="decrease" data-product-id="${item.id}" aria-label="Decrease ${item.name} quantity">&minus;</button>
            <span>${item.quantity}</span>
            <button type="button" data-action="increase" data-product-id="${item.id}" aria-label="Increase ${item.name} quantity">+</button>
          </div>
          <strong>${formatPrice(item.price * item.quantity)}</strong>
        </div>
      </div>
    `;
    cartItems.append(cartItem);
  });

  cartTotal.textContent = formatPrice(totalPrice);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  renderCart();
}

function updateQuantity(productId, change) {
  const item = cart.find((cartItem) => cartItem.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.id !== productId);
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function setCartOpen(isOpen) {
  cartDrawer.classList.toggle('is-open', isOpen);
  drawerBackdrop.hidden = !isOpen;
  cartDrawer.setAttribute('aria-hidden', String(!isOpen));
  cartTrigger.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('drawer-open', isOpen);
}

async function fetchProducts() {
  try {
    const response = await fetch('./products.json');
    if (!response.ok) throw new Error(`Product request failed: ${response.status}`);
    products = await response.json();
    renderProducts();
  } catch (error) {
    loadingState.textContent = 'We could not load the collection. Please refresh and try again.';
    console.error('Unable to load products:', error);
  }
}

searchInput.addEventListener('input', renderProducts);

categoryFilters.addEventListener('click', (event) => {
  const filterButton = event.target.closest('[data-category]');
  if (!filterButton) return;

  selectedCategory = filterButton.dataset.category;
  document.querySelectorAll('.filter-button').forEach((button) => {
    button.classList.toggle('active', button === filterButton);
  });
  renderProducts();
});

productGrid.addEventListener('click', (event) => {
  const addButton = event.target.closest('[data-product-id]');
  if (!addButton) return;
  addToCart(Number(addButton.dataset.productId));
});

cartItems.addEventListener('click', (event) => {
  const actionButton = event.target.closest('[data-action]');
  if (!actionButton) return;

  const productId = Number(actionButton.dataset.productId);
  const { action } = actionButton.dataset;
  if (action === 'increase') updateQuantity(productId, 1);
  if (action === 'decrease') updateQuantity(productId, -1);
  if (action === 'remove') removeFromCart(productId);
});

cartTrigger.addEventListener('click', () => setCartOpen(true));
closeCartButton.addEventListener('click', () => setCartOpen(false));
drawerBackdrop.addEventListener('click', () => setCartOpen(false));
continueShoppingButton.addEventListener('click', () => setCartOpen(false));

clearFiltersButton.addEventListener('click', () => {
  searchInput.value = '';
  selectedCategory = 'All';
  document.querySelectorAll('.filter-button').forEach((button) => {
    button.classList.toggle('active', button.dataset.category === 'All');
  });
  renderProducts();
});

checkoutButton.addEventListener('click', () => {
  alert('Thanks for shopping with ShopNest! Checkout is coming soon.');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setCartOpen(false);
});

renderCart();
fetchProducts();
