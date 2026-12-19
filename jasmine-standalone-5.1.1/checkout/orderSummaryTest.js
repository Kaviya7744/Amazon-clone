import{renderOrderSummary} from '../../scripts/checkout/orderSummary.js';
import{loadFromStorage} from '../../data/cart.js';
describe('test suite: renderOrderSummary',() =>
  {
  it('displays the cart', ()=>{
    document.querySelector('.js-test-container').innerHTML=
    `
    <div class="js-order-summary"></div>
    `;
    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify( [
  {
    productId:productId2,
    quantity: 2,
    deliveryOptionId:'1',
  
   },
  {
    productId:productId2,
    quantity: 1,
    deliveryOptionId:'2'
  }
]);
    });
    loadFromStorage();
     renderOrderSummary();
  });
});