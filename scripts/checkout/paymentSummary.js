import{cart, saveToStorage} from '../../data/cart.js';
import { getProduct } from '../../data/products.js';
import { getDeliveryOption } from '../../data/deliveryOptions.js';
import { formatCurrency } from '../utils/money.js';
export function renderPaymentSummary()
{
  //model
  let productPricerupees = 0;
  let shippingPricerupees = 0;
  let cartQuantity = 0;
 cart.forEach((cartItem)=>
  {

  const product = getProduct(cartItem.productId);

  productPricerupees += product.pricerupees * cartItem.quantity;

    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);

   shippingPricerupees += deliveryOption.pricerupees;

  cartQuantity += cartItem.quantity;
  
 });
const totalBeforeTaxrupees = productPricerupees + shippingPricerupees;
const taxCents = totalBeforeTaxrupees * 0.1;

const totalRupees = totalBeforeTaxrupees + taxCents;

const paymentSummaryHTML = `
 <div class="payment-summary-title">
            Order Summary
          </div>

      <div class="payment-summary-row">
        <div>Items(${cartQuantity}):
        </div>
        <div class="payment-summary-money"> 
        
        &#8377;${formatCurrency(productPricerupees)}
        </div>
      </div>

      <div class="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money"> 
        &#8377;
    ${formatCurrency(productPricerupees)}
        </div>
      </div>

      <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div class="payment-summary-money"> &#8377;
  ${formatCurrency(totalBeforeTaxrupees)}</div>
      </div>

      <div class="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div class="payment-summary-money"> &#8377;
        ${formatCurrency(taxCents)}
        </div>
      </div>

      <div class="payment-summary-row total-row">
        <div>Order total:</div>
        <div class="payment-summary-money"> &#8377;
        ${formatCurrency(totalRupees)}
        </div>
      </div>

      <button class="place-order-button button-primary js-place-order">
        Place your order
      </button>
    `;

    document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;
    document.querySelector('.js-place-order')
.addEventListener('click', () => {

  const order = {
    id: crypto.randomUUID(),
    orderTime: new Date().toISOString(),
    total: totalRupees,

    products: cart.map((cartItem) => {
      const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);

      return {
        productId: cartItem.productId,
        quantity: cartItem.quantity,
        estimatedDeliveryTime: new Date(
          Date.now() + deliveryOption.deliveryDays * 24 * 60 * 60 * 1000
        ).toISOString()
      };
    })
  };

  const orders = JSON.parse(localStorage.getItem('orders')) || [];

  orders.unshift(order);

  localStorage.setItem('orders', JSON.stringify(orders));

  cart.length = 0;
  saveToStorage();

  window.location.href = 'orders.html';
});
}


