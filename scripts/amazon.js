import {cart,saveToStorage} from '../../data/cart.js';
import {products} from '../../data/products.js';
import { formatCurrency } from './utils/money.js';



    let productsHTML = '';

    products.forEach((product) =>{

      productsHTML = productsHTML + `
          <div class="product-container">
              <div class="product-image-container">
                <img class="product-image"
                  src="${product.image}">
              </div>

              <div class="product-name limit-text-to-2-lines">
              ${product.name}
              </div>

          <div class="product-rating-container">
                <img class="product-rating-stars"
                  src="${product.getStarsUrl()}">
                <div class="product-rating-count link-primary">
                  ${product.rating.count}
                </div>
              </div>

              <div class="product-price">
            ${product.getPrice()}
              </div>

          <div class="product-quantity-container">
    <select class="quantity-selector-${product.id}">
          <option selected value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                  <option value="8">8</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                </select>
              </div>
      
              ${product.extraInfoHTML()}
            
            <div class="product-spacer"></div>

            <div class="added-to-cart js-added-to-cart-${product.id}">
                <img src="images/icons/checkmark.png">
                Added
              </div>

            <button class="add-to-cart-button button-primary" data-product-id="${product.id}">
                Add to Cart
              </button>
            </div>`;
    });

    document.querySelector('.js-products-grid').innerHTML = productsHTML;

    // This listener watches the whole page for clicks
    document.addEventListener('click', (event) => {
      
      // 1. Check if the element clicked is actually our "Add to Cart" button
      // (We use a class selector that matches your HTML button)
    
      const button = event.target.closest(`.add-to-cart-button`) || event.target.closest(`.button-primary`);
      

      if(button)
    {

    const productId1 = button.dataset.productId;

      const addImg = document.querySelector(`.js-added-to-cart-${productId1}`) 
      ||document.querySelector(`added-to-cart-${productId1}`);

      addImg.classList.add('Added');

      setTimeout(()=>
        {
          addImg.classList.remove('Added');
      },2000);
      }
      
      if (!button) return; // If it's not the button, ignore the click!

      console.log('Button clicked! Product ID:', button.dataset.productId);

      // 2. Extract the product ID from the data attribute
   
       addTocart(button);
    updatecartQuantity();
    
    });
     
   
    updatecartQuantity();
  
export function addTocart(button) {
  const productId = button.dataset.productId;

  const selector = document.querySelector(
    `.quantity-selector-${productId}`
  );

  const quantity = Number(selector.value);

  // Find the existing product in the cart
  const matchingItem = cart.find((cartItem) => {
    return String(cartItem.productId) === String(productId);
  });

  if (matchingItem) {
    // Product already exists, update quantity
    matchingItem.quantity += quantity;
  } else {
    // Product doesn't exist, add a new product
    cart.push({
      productId: productId,
      quantity: quantity,
      deliveryOptionId: '1'
    });
  }

  saveToStorage();
}
     
function updatecartQuantity()
{
   let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
   
     
  });

  // 7. Update the HTML display element
  // (Change '.js-cart-quantity' to whatever class your header text uses)
  
 const cartDisplay = document.querySelector('.js-cart-quantity') || document.querySelector('.cart-quantity');
  if (cartDisplay) {
    cartDisplay.innerHTML = cartQuantity;
  
  } 
  else {
    console.error('Could not find the cart quantity text display element on the page.');
  }

}

