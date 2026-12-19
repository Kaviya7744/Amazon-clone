import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
export const deliveryOptions = 
[{
  id:'1',
  deliveryDays:7,
  pricerupees:0
},
{
  id:'2',
  deliveryDays:3,
  pricerupees: 45
},
{
  id:'3',
  deliveryDays:1,
  pricerupees:55
}
];

//To select delivery options
export function getDeliveryOption(deliveryOptionId)
{
      let deliveryOption;

  deliveryOptions.forEach((option) => 
    {
    if(option.id === deliveryOptionId) 
    {
      deliveryOption = option;
    }
  });
return deliveryOption || deliveryOptions[0];
}

export function calculateDeliveryDate(deliveryOption)
{
  const today = dayjs();
const deliveryDate = today.add(deliveryOption.deliveryDays, 'days'); 
const dateString = deliveryDate.format('dddd MMMM D');
return dateString;
}