import { cart, saveToStorage } from '../data/cart.js';
import { getProduct } from '../data/products.js';
import { formatCurrency } from './utils/money.js';

// Load saved orders from localStorage (or import from ../data/orders.js if you have that file)

const orders = JSON.parse(localStorage.getItem('orders')) || [];



saveToStorage();
 export function formatOrderDate(dateString)
{
  return new Date(dateString).toLocaleDateString('en-US',
  {
    month:'long',
    day: 'numeric',
    year: 'numeric'
  });
}

const ordersGrid = document.querySelector('.orders-grid');
function addToCart(productId, quantity = 1) {
  const matchingItem = cart.find(
    (cartItem) => String(cartItem.productId) === String(productId)
  );

  if (matchingItem) {
    matchingItem.quantity += quantity;
  } else {
    cart.push({
      productId,
      quantity,
      deliveryOptionId: '1'
    });
  }

  saveToStorage();
}

function updateCartQuantity() {
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  const cartDisplay = document.querySelector('.js-cart-quantity') || document.querySelector('.cart-quantity');
  if (cartDisplay) {
    cartDisplay.innerHTML = cartQuantity;
  }
}


function productDetailsHTML(order) {
  return order.products.map((item) => {
    const product = getProduct(item.productId);
    if (!product) return '';

    const delivered = new Date(item.estimatedDeliveryTime) <= new Date();
    const deliveryText = delivered
      ? `Delivered on: ${formatDeliveryDate(item.estimatedDeliveryTime)}`
      : `Arriving on: ${formatDeliveryDate(item.estimatedDeliveryTime)}`;

    const trackingUrl = `tracking.html?orderId=${encodeURIComponent(order.id)}&productId=${encodeURIComponent(item.productId)}`;

    return `
      <div class="product-image-container">
        <img src="${product.image}">
      </div>
      <div class="product-details">
        <div class="product-name">${product.name}</div>
        <div class="product-delivery-date">${deliveryText}</div>
        <div class="product-quantity">Quantity: ${item.quantity}</div>

        <button class="buy-again-button button-primary js-buy-again" data-product-id="${product.id}">

          <img class="buy-again-icon" src="images/icons/buy-again.png">
          <span class="buy-again-message">Buy it again</span>
        </button>
      </div>
      <div class="product-actions">
       
          <button class="track-package-button button-secondary">
            Track package
          </button>
      
      </div>
    `;
  }).join('');
}

function renderOrders() {
  if (orders.length === 0) {
    ordersGrid.innerHTML = `
      <div>
        You haven't placed any orders yet.
        <a class="link-primary" href="amazon.html">Start shopping</a>
      </div>
    `;
    return;
  }

  ordersGrid.innerHTML = orders.map((order) => `
    <div class="order-container">
      <div class="order-header">
        <div class="order-header-left-section">
          <div class="order-date">
            <div class="order-header-label">Order Placed:</div>
            <div>${formatOrderDate(order.orderTime)}</div>
          </div>
          <div class="order-total">
            <div class="order-header-label">Total:</div>
            <div>₹${formatCurrency(order.total)}</div>
          </div>
        </div>
        <div class="order-header-right-section">
          <div class="order-header-label">Order ID:</div>
          <div>${order.id}</div>
        </div>
      </div>
      <div class="order-details-grid">
        ${productDetailsHTML(order)}
      </div>
    </div>
  `).join('');
}

ordersGrid.addEventListener('click', (event) => {
  const button = event.target.closest('.js-buy-again');
  if (!button) return;

  addToCart(button.dataset.productId, 1);
  updateCartQuantity();

  const message = button.querySelector('.buy-again-message');
  message.textContent = '\u2713 Added';
  setTimeout(() => {
    message.textContent = 'Buy it again';
  }, 1000);
});

updateCartQuantity();

function formatDeliveryDate(isoString) {
  return new Date(isoString).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric'
  });
}

renderOrders();
