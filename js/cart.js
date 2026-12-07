/* Peak & Wave - Cart & Wishlist Management */
const CART_KEY = 'pw_cart';
const WISHLIST_KEY = 'pw_wishlist';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartUI();
  window.dispatchEvent(new CustomEvent('cartUpdated'));
}

function addToCart(productId, quantity = 1, variants = {}) {
  const cart = getCart();
  const size = variants.size || '';
  const color = variants.color || '';
  const existing = cart.find(item => item.id === productId && (item.size || '') === size && (item.color || '') === color);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id: productId, quantity, ...(size ? { size } : {}), ...(color ? { color } : {}) });
  }
  saveCart(cart);
  showToast(t('add_to_cart') + ' ✓');
  // Animate cart icon
  const cartIcon = document.querySelector('.cart-icon');
  if (cartIcon) {
    cartIcon.classList.add('cart-bounce');
    setTimeout(() => cartIcon.classList.remove('cart-bounce'), 400);
  }
}

function removeFromCart(productId) {
  let cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
}

function updateQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart(cart);
  }
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function clearCart() {
  saveCart([]);
}

function updateCartUI() {
  const count = getCartCount();
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

// Wishlist
function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
  } catch {
    return [];
  }
}

function saveWishlist(list) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
  updateWishlistUI();
  window.dispatchEvent(new CustomEvent('wishlistUpdated'));
}

function toggleWishlist(productId) {
  let list = getWishlist();
  if (list.includes(productId)) {
    list = list.filter(id => id !== productId);
    showToast(t('cart_remove') + ' ✓');
  } else {
    list.push(productId);
    showToast(t('add_to_wishlist') + ' ✓');
  }
  saveWishlist(list);
  return list.includes(productId);
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

function updateWishlistUI() {
  const count = getWishlist().length;
  document.querySelectorAll('.wishlist-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
  
  // Update heart icons
  document.querySelectorAll('[data-wishlist]').forEach(btn => {
    const id = btn.dataset.wishlist;
    const active = isInWishlist(id);
    btn.classList.toggle('active', active);
    const icon = btn.querySelector('svg, i');
    if (icon) {
      // Simple visual change
      btn.style.color = active ? 'var(--color-orange)' : '';
    }
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
  updateWishlistUI();
});
