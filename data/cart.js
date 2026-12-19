
export let cart = [];

loadFromStorage();

function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart')) || [];
}

export function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  const matchingItem = cart.find((cartItem) =>
    String(cartItem.productId) === String(productId)
  );

  if (matchingItem) {
    matchingItem.deliveryOptionId = deliveryOptionId;
    saveToStorage();
  }
}

export function removeFromCart(productId) {
  cart = cart.filter((cartItem) =>
    String(cartItem.productId) !== String(productId)
  );

  saveToStorage();
}

export function updateQuantity(productId, newQuantity) {
  const matchingItem = cart.find((cartItem) =>
    String(cartItem.productId) === String(productId)
  );

  if (matchingItem) {
    matchingItem.quantity = newQuantity;
    saveToStorage();
  }
}
