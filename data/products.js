import { formatCurrency } from "../scripts/utils/money.js";
export function  getProduct(productId)
{
   let matchingProduct;
  
    products.forEach((product) => {
      if (product.id === productId) {
        matchingProduct = product;
      }
    });
    return matchingProduct;
}
//wrapping a regular object inside a class
class Product
{
  id;
  image;
  name;
  rating;
  pricerupees;


  constructor(productDetails)
  {
    //this is converting an object into a class:
    this.id = productDetails.id;
    this.image = productDetails.image;
    this.name = productDetails.name;
    this.rating = productDetails.rating;
    this.pricerupees=productDetails.pricerupees;
  }
 //we use methods to simplify our code:
  getStarsUrl(){
   return `images/ratings/rating-${this.rating.stars * 10}.png`;
  }

  getPrice()
  {
    return `&#8377; ${formatCurrency(this.pricerupees)}`;
  }
  extraInfoHTML(){
    return'';//means clothing will automa get the xtraingohtml method
  }
}
//inheritance cuz clothing will have sizechart and also if we create a new class we will be duolicating the data so we use inheritance
class Clothing extends Product{

 sizeChartLink;

 constructor(productDetails)
 {
  super(productDetails);  //this call the parent constructor
  this.sizeChartLink = productDetails.sizeChartLink;
 }

 extraInfoHTML() //override/replace the parent's method
 { 
  //super.extraInfoHTML();
  return `
  <a href="${this.sizeChartLink}" target ="_blank"> Size chart</a>
  `;
 }
}




export const products = [
 {
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    image: "images/products/athletic-cotton-socks-6-pairs.jpg",
    name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
    rating: {
      stars: 4.5,
      count: 87
    },
    pricerupees: 180.76,
    keywords: [
      "socks",
      "sports",
      "apparel"
    ]
  },
  {
    id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    image: "images/products/intermediate-composite-basketball.jpg",
    name: "Intermediate Size Basketball",
    rating: {
      stars: 4,
      count: 127
    },
    pricerupees: 322,
    keywords: [
      "sports",
      "basketballs"
    ]
  },
  {
    id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
    image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name: "Adults Plain Cotton T-Shirt - 2 Pack",
    rating: {
      stars: 4.5,
      count: 56
    },
    pricerupees: 250.75,
    keywords: [
      "tshirts",
      "apparel",
      "mens"
    ],
    type: "clothing",//discriminator property
    sizeChartLink: "images/clothing-size-chart.png"
  },
  {
    id: "54e0eccd-8f36-462b-b68a-8182611d9add",
    image: "images/products/black-2-slot-toaster.jpg",
    name: "2 Slot Toaster - Black",
    rating: {
      stars: 5,
      count: 2197
    },
    pricerupees: 2899.99,
    keywords: [
      "toaster",
      "kitchen",
      "appliances"
    ]
  },
  {
    id: "3ebe75dc-64d2-4137-8860-1f5a963e534b",
    image: "images/products/6-piece-white-dinner-plate-set.jpg",
    name: "6 Piece White Dinner Plate Set",
    rating: {
      stars: 4,
      count: 37
    },
    pricerupees: 340,
    keywords: [
      "plates",
      "kitchen",
      "dining"
    ]
  },
  {
    id: "8c9c52b5-5a19-4bcb-a5d1-158a74287c53",
    image: "images/products/6-piece-non-stick-baking-set.webp",
    name: "6-Piece Nonstick, Carbon Steel Oven Bakeware Baking Set",
    rating: {
      stars: 4.5,
      count: 175
    },
    pricerupees: 999.09,
    keywords: [
      "kitchen",
      "cookware"
    ]
  },
  {
    id: "dd82ca78-a18b-4e2a-9250-31e67412f98d",
    image: "images/products/plain-hooded-fleece-sweatshirt-yellow.jpg",
    name: "Plain Hooded Fleece Sweatshirt",
    rating: {
      stars: 4.5,
      count: 317
    },
    pricerupees: 233,
    keywords: [
      "hoodies",
      "sweaters",
      "apparel"
    ]
  },
  {
    id: "77919bbe-0e56-475b-adde-4f24dfed3a04",
    image: "images/products/luxury-tower-set-6-piece.jpg",
    name: "Luxury Towel Set - Graphite Gray",
    rating: {
      stars: 4.5,
      count: 144
    },
    pricerupees: 366,
    keywords: [
      "bathroom",
      "washroom",
      "restroom",
      "towels",
      "bath towels"
    ]
  },
  {
    id: "3fdfe8d6-9a15-4979-b459-585b0d0545b9",
    image: "images/products/liquid-laundry-detergent-plain.jpg",
    name: "Liquid Laundry Detergent, 110 Loads, 82.5 Fl Oz",
    rating: {
      stars: 4.5,
      count: 305
    },
    pricerupees: 1800,
    keywords: [
      "bathroom",
      "cleaning"
    ]
  },
  {
    id: "58b4fc92-e98c-42aa-8c55-b6b79996769a",
    image: "images/products/knit-athletic-sneakers-gray.jpg",
    name: "Waterproof Knit Athletic Sneakers - Gray",
    rating: {
      stars: 4,
      count: 89
    },
    pricerupees: 690,
    keywords: [
      "shoes",
      "running shoes",
      "footwear"
    ]
  },
  {
    id: "5968897c-4d27-4872-89f6-5bcb052746d7",
    image: "images/products/women-chiffon-beachwear-coverup-black.jpg",
    name: "Women's Chiffon Beachwear Cover Up - Black",
    rating: {
      stars: 4.5,
      count: 235
    },
    pricerupees: 321,
    keywords: [
      "robe",
      "swimsuit",
      "swimming",
      "bathing",
      "apparel"
    ],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png"
  },
  {
    id: "aad29d11-ea98-41ee-9285-b916638cac4a",
    image: "images/products/round-sunglasses-black.jpg",
    name: "Round Sunglasses",
    rating: {
      stars: 4.5,
      count: 30
    },
    pricerupees: 214,
    keywords: [
      "accessories",
      "shades"
    ]
  },
  {
    id: "04701903-bc79-49c6-bc11-1af7e3651358",
    image: "images/products/women-beach-sandals.jpg",
    name: "Women's Two Strap Buckle Sandals - Tan",
    rating: {
      stars: 4.5,
      count: 562
    },
    pricerupees: 367,
    keywords: [
      "footwear",
      "sandals",
      "womens",
      "beach",
      "summer"
    ]
  },
  {
    id: "901eb2ca-386d-432e-82f0-6fb1ee7bf969",
    image: "images/products/blackout-curtain-set-beige.webp",
    name: "Blackout Curtains Set 4-Pack - Beige",
    rating: {
      stars: 4.5,
      count: 232
    },
    pricerupees: 945,
    keywords: [
      "bedroom",
      "curtains",
      "home"
    ]
  },
  {
    id: "82bb68d7-ebc9-476a-989c-c78a40ee5cd9",
    image: "images/products/men-slim-fit-summer-shorts-gray.jpg",
    name: "Men's Slim-Fit Summer Shorts",
    rating: {
      stars: 4,
      count: 160
    },
    pricerupees: 265,
    keywords: [
      "shorts",
      "apparel",
      "mens"
    ]
  },
  {
    id: "c2a82c5e-aff4-435f-9975-517cfaba2ece",
    image: "images/products/electric-glass-and-steel-hot-water-kettle.webp",
    name: "Electric Glass and Steel Hot Tea Water Kettle - 1.7-Liter",
    rating: {
      stars: 5,
      count: 846
    },
    pricerupees: 1585,
    keywords: [
      "water boiler",
      "appliances",
      "kitchen"
    ]
  },
  {
    id: "6b07d4e7-f540-454e-8a1e-363f25dbae7d",
    image: "images/products/facial-tissue-2-ply-18-boxes.jpg",
    name: "Ultra Soft Tissue 2-Ply - 18 Box",
    rating: {
      stars: 4,
      count: 99
    },
    pricerupees: 289,
    keywords: [
      "kleenex",
      "tissues",
      "kitchen",
      "tissues box",
      "napkins"
    ]
  },
  {
    id: "a82c6bac-3067-4e68-a5ba-d827ac0be010",
    image: "images/products/straw-sunhat.webp",
    name: "Straw Lifeguard Sun Hat",
    rating: {
      stars: 4,
      count: 215
    },
    pricerupees: 122,
    keywords: [
      "hats",
      "straw hats",
      "summer",
      "apparel"
    ]
  },
  {
    id: "e4f64a65-1377-42bc-89a5-e572d19252e2",
    image: "images/products/sky-flower-stud-earrings.webp",
    name: "Sterling Silver Sky Flower Stud Earrings",
    rating: {
      stars: 4.5,
      count: 52
    },
    pricerupees: 45,
    keywords: [
      "jewelry",
      "accessories",
      "womens"
    ]
  },
  {
    id: "b0f17cc5-8b40-4ca5-9142-b61fe3d98c85",
    image: "images/products/women-stretch-popover-hoodie-black.jpg",
    name: "Women's Stretch Popover Hoodie",
    rating: {
      stars: 4.5,
      count: 2465
    },
    pricerupees: 212,
    keywords: [
      "hooded",
      "hoodies",
      "sweaters",
      "womens",
      "apparel"
    ],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png"
  },
  {
    id: "a93a101d-79ef-4cf3-a6cf-6dbe532a1b4a",
    image: "images/products/bathroom-rug.jpg",
    name: "Bathroom Bath Rug Mat 20 x 31 Inch - Grey",
    rating: {
      stars: 4.5,
      count: 119
    },
    pricerupees: 2544,
    keywords: [
      "bathmat",
      "bathroom",
      "home"
    ]
  },
  {
    id: "4f4fbcc2-4e72-45cc-935c-9e13d79cc57f",
    image: "images/products/women-knit-ballet-flat-black.jpg",
    name: "Women's Knit Ballet Flat",
    rating: {
      stars: 4,
      count: 326
    },
    pricerupees: 342,
    keywords: [
      "shoes",
      "flats",
      "womens",
      "footwear"
    ]
  },
  {
    id: "8b5a2ee1-6055-422a-a666-b34ba28b76d4",
    image: "images/products/men-golf-polo-t-shirt-blue.jpg",
    name: "Men's Regular-Fit Quick-Dry Golf Polo Shirt",
    rating: {
      stars: 4.5,
      count: 2556
    },
    pricerupees: 122,
    keywords: [
      "tshirts",
      "shirts",
      "apparel",
      "mens"
    ],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png"
  },
  {
    id: "b86ddc8b-3501-4b17-9889-a3bad6fb585f",
    image: "images/products/trash-can-with-foot-pedal-50-liter.jpg",
    name: "Trash Can with Foot Pedal - Brushed Stainless Steel",
    rating: {
      stars: 4.5,
      count: 2286
    },
    pricerupees: 988,
    keywords: [
      "garbage",
      "bins",
      "cans",
      "kitchen"
    ]
  },
  {
    id: "19c6a64a-5463-4d45-9af8-e41140a4100c",
    image: "images/products/duvet-cover-set-blue-twin.jpg",
    name: "Duvet Cover Set with Zipper Closure",
    rating: {
      stars: 4,
      count: 456
    },
    pricerupees: 564,
    keywords: [
      "bedroom",
      "bed sheets",
      "sheets",
      "covers",
      "home"
    ]
  },
  {
    id: "d2785924-743d-49b3-8f03-ec258e640503",
    image: "images/products/women-chunky-beanie-gray.webp",
    name: "Women's Chunky Cable Beanie - Gray",
    rating: {
      stars: 5,
      count: 83
    },
    pricerupees: 263,
    keywords: [
      "hats",
      "winter hats",
      "beanies",
      "tuques",
      "apparel",
      "womens"
    ]
  },
  {
    id: "ee1f7c56-f977-40a4-9642-12ba5072e2b0",
    image: "images/products/men-chino-pants-beige.jpg",
    name: "Men's Classic-fit Pleated Chino Pants",
    rating: {
      stars: 4.5,
      count: 9017
    },
    pricerupees: 589,
    keywords: [
      "pants",
      "apparel",
      "mens"
    ]
  },
  {
    id: "1c079479-8586-494f-ab53-219325432536",
    image: "images/products/men-athletic-shoes-green.jpg",
    name: "Men's Athletic Sneaker",
    rating: {
      stars: 4,
      count: 229
    },
    pricerupees: 890,
    keywords: [
      "shoes",
      "running shoes",
      "footwear",
      "mens"
    ]
  },
  {
    id: "4df68c27-fd59-4a6a-bbd1-e754ddb6d53c",
    image: "images/products/men-navigator-sunglasses-brown.jpg",
    name: "Men's Navigator Sunglasses Pilot",
    rating: {
      stars: 3.5,
      count: 42
    },
    pricerupees: 109,
    keywords: [
      "sunglasses",
      "glasses",
      "accessories",
      "shades"
    ]
  },
  {
    id: "4e37dd03-3b23-4bc6-9ff8-44e112a92c64",
    image: "images/products/non-stick-cooking-set-15-pieces.webp",
    name: "Non-Stick Cookware Set, Pots, Pans and Utensils - 15 Pieces",
    rating: {
      stars: 4.5,
      count: 511
    },
    pricerupees: 1797,
    keywords: [
      "cooking set",
      "kitchen"
    ]
  },
  {
    id: "a434b69f-1bc1-482d-9ce7-cd7f4a66ce8d",
    image: "images/products/vanity-mirror-silver.jpg",
    name: "Vanity Mirror with Heavy Base - Chrome",
    rating: {
      stars: 4.5,
      count: 130
    },
    pricerupees: 649,
    keywords: [
      "bathroom",
      "washroom",
      "mirrors",
      "home"
    ]
  },
  {
    id: "a45cfa0a-66d6-4dc7-9475-e2b01595f7d7",
    image: "images/products/women-french-terry-fleece-jogger-camo.jpg",
    name: "Women's Fleece Jogger Sweatpant",
    rating: {
      stars: 4.5,
      count: 248
    },
    pricerupees: 400,
    keywords: [
      "pants",
      "sweatpants",
      "jogging",
      "apparel",
      "womens"
    ]
  },
  {
    id: "d339adf3-e004-4c20-a120-40e8874c66cb",
    image: "images/products/double-elongated-twist-french-wire-earrings.webp",
    name: "Double Oval Twist French Wire Earrings - Gold",
    rating: {
      stars: 4.5,
      count: 117
    },
    pricerupees: 2400,
    keywords: [
      "accessories",
      "womens"
    ]
  },
  {
    id: "d37a651a-d501-483b-aae6-a9659b0757a0",
    image: "images/products/round-airtight-food-storage-containers.jpg",
    name: "Round Airtight Food Storage Containers - 5 Piece",
    rating: {
      stars: 4,
      count: 126
    },
    pricerupees: 499,
    keywords: [
      "boxes",
      "food containers",
      "kitchen"
    ]
  },
  {
    id: "0d7f9afa-2efe-4fd9-b0fd-ba5663e0a524",
    image: "images/products/coffeemaker-with-glass-carafe-black.jpg",
    name: "Coffeemaker with Glass Carafe and Reusable Filter - 25 Oz, Black",
    rating: {
      stars: 4.5,
      count: 1211
    },
    pricerupees: 2950,
    keywords: [
      "coffeemakers",
      "kitchen",
      "appliances"
    ]
  },
  {
    id: "02e3a47e-dd68-467e-9f71-8bf6f723fdae",
    image: "images/products/blackout-curtains-black.jpg",
    name: "Blackout Curtains Set 42 x 84-Inch - Black, 2 Panels",
    rating: {
      stars: 4.5,
      count: 363
    },
    pricerupees: 359,
    keywords: [
      "bedroom",
      "home"
    ]
  },
  {
    id: "8a53b080-6d40-4a65-ab26-b24ecf700bce",
    image: "images/products/cotton-bath-towels-teal.webp",
    name: "100% Cotton Bath Towels - 2 Pack, Light Teal",
    rating: {
      stars: 4.5,
      count: 93
    },
    pricerupees: 270,
    keywords: [
      "bathroom",
      "home",
      "towels"
    ]
  },
  {
    id: "10ed8504-57db-433c-b0a3-fc71a35c88a1",
    image: "images/products/knit-athletic-sneakers-pink.webp",
    name: "Waterproof Knit Athletic Sneakers - Pink",
    rating: {
      stars: 4,
      count: 89
    },
    pricerupees: 430,
    keywords: [
      "shoes",
      "running shoes",
      "footwear",
      "womens"
    ]
  },
  {
    id: "77a845b1-16ed-4eac-bdf9-5b591882113d",
    image: "images/products/countertop-blender-64-oz.jpg",
    name: "Countertop Blender - 64oz, 1400 Watts",
    rating: {
      stars: 4,
      count: 3
    },
    pricerupees: 1747,
    keywords: [
      "food blenders",
      "kitchen",
      "appliances"
    ]
  },
  {
    id: "36c64692-677f-4f58-b5ec-0dc2cf109e27",
    image: "images/products/floral-mixing-bowl-set.jpg",
    name: "10-Piece Mixing Bowl Set with Lids - Floral",
    rating: {
      stars: 5,
      count: 679
    },
    pricerupees: 399,
    keywords: [
      "mixing bowls",
      "baking",
      "cookware",
      "kitchen"
    ]
  },
  {
    id: "aaa65ef3-8d6f-4eb3-bc9b-a6ea49047d8f",
    image: "images/products/kitchen-paper-towels-30-pack.jpg",
    name: "2-Ply Kitchen Paper Towels - 30 Pack",
    rating: {
      stars: 4.5,
      count: 1045
    },
    pricerupees: 199,
    keywords: [
      "kitchen",
      "kitchen towels",
      "tissues"
    ]
  },
  {
    id: "bc2847e9-5323-403f-b7cf-57fde044a955",
    image: "images/products/men-cozy-fleece-zip-up-hoodie-red.jpg",
    name: "Men's Full-Zip Hooded Fleece Sweatshirt",
    rating: {
      stars: 4.5,
      count: 3157
    },
    pricerupees: 370,
    keywords: [
      "sweaters",
      "hoodies",
      "apparel",
      "mens"
    ]
  },
   {
    id: "bc2847e9-5323-403f-b1cf-57fde044a955",
    image: "products/3- Piece Layered Bracelet Combo Set.jpg",
    name: "3- Piece Layered Bracelet Combo Set",
    rating: {
      stars: 4.5,
      count: 317
    },
    pricerupees: 260,
    keywords: [
      "bracelet",
      "women",
      "party",
      "jwellery"
    ]
  },
  {
    id: "bc2847e9-5323-403h-b1cf-57fde044a955",
    image: "products/Checkered Oversized Fit shirrt -S.jpg",
    name: "Checkered Oversized Fit Shirt For Men",
    rating: {
      stars: 4,
      count: 57
    },
    pricerupees: 320,
    keywords: [
      "Shirt",
      "men",
      "party",
      "wears"
    ]
  },
 
   {
    id: "bc2847e9-5323-40b4v473h-b1cf-57fde044a955",
    image: "products/RENEE Stay Forever Matte Liquid Lipstick.jpg",
    name: "RENEE Stay forever Matte Liquid Lipstick",
    rating: {
      stars: 4,
      count: 51
    },
    pricerupees: 420,
    keywords: [
      "lipstick",
      "women",
      "lip",
      "renee"
    ]
  },
  {
    id: "bc2837e9-5323-403h-b1cf-57fde044a955",
    image: "products/RENEE Stunner Matte Lipstick, 4Gm.jpg",
    name: "RENEE Stunner Matte Lipstick",
    rating: {
      stars: 4,
      count: 598
    },
    pricerupees: 300,
    keywords: [
      "lipstick",
      "women",
      "lip",
      "renee"
    ]
  },
  {
    id: "ac2847e9-5323-403h-b1cf-57fde044a955",
    image: "products/Traditional Hoop Jhumka Earrings.jpg",
    name: "Traditional Hoop Jhumka Earrings ",
    rating: {
      stars: 4.5,
      count: 589
    },
    pricerupees: 123,
    keywords: [
      "earrings",
      "ear",
      "jwellery",
      "party"
    ]
  },
  {
    id: "ac2847e9-5326-403h-b1cf-57fde044a955",
    image: "products/Radient creamy conceler.jpg",
    name: "Radient creamy concealer ",
    rating: {
      stars: 4.5,
      count: 127
    },
    pricerupees: 170,
    keywords: [
      "concealer",
      "face",
      "women",
      "party"
    ]
  },
  {
    id: "ac2847e9-5326-403h-b1cf-57fde024a955",
    image: "products/Trendy women's party wear - Sojoee.jpg",
    name: "Trendy Women's Party Wear- Sojoee",
    rating: {
      stars: 4,
      count: 5677
    },
    pricerupees: 124,
    keywords: [
      "dress",
      "party",
      "women",
      "trendy"
    ]
  },
   {
    id: "ac2847e9-5126-403h-b1cf-57fde224a9",
    image: "products/woman Dress , perfect outfit Lastest.jpg",
    name: "Women Dress, Perfect Fit Latest",
    rating: {
      stars: 4,
      count: 987
    },
    pricerupees: 1040,
    keywords: [
      "dress",
      "party",
      "women",
      "trendy"
    ]
  },
 {
    id: "es2827e9-5126-403h-b1cf-57fde021a955",
    image: "products/Swiss beauty liquid concelear.jpg",
    name: "Swiss beauty liquid concelear",
    rating: {
      stars: 4.5,
      count: 237
    },
    pricerupees: 220,
    keywords: [
      "concealer",
      "women",
      "face",
      "trendy"
    ]
  },
  {
    id: "es2827e3-5126-403h-b1cf-57fde021a955",
    image: "products/Miraya 22k Gold Earrings.jpg",
    name: "Miraya 22k Gold Earrings",
    rating: {
      stars: 4,
      count: 2347
    },
    pricerupees: 2500,
    keywords: [
      "earring",
      "women",
      "face",
      "trendy"
    ]
  },
  {
    id: "es2827e3-5146-403h-b1cf-57fde021a955",
    image: "products/Men ribbed Relaed fit trousers.jpg",
    name: "Men ribbed Relaed fit trousers",
    rating: {
      stars: 4,
      count: 50
    },
    pricerupees: 440,
    keywords: [
      "men",
      "pants",
      "trouser",
      "trendy"
    ]
  },
 {
    id: "es2827e3-5146-403h-b1cf-57fde02847a955",
    image: "products/Eterns Marvelous Foundation-Dazller.jpg",
    name: "Eterns Marvelous Foundation-Dazller",
    rating: {
      stars: 3.5,
      count: 267
    },
    pricerupees: 240,
    keywords: [
      "women",
      "foundation",
      "party",
      "lipstick"
    ]
  },
  {
    id: "es2827e3-5146-403h-b765361cf-57fde02847a955",
    image: "products/Buy high Coverage Liquid Foundation Mars-Multiple shades.jpg",
    name: "Buy high Coverage Liquid Foundation Mars-Multiple shades",
    rating: {
      stars: 5,
      count: 687
    },
    pricerupees: 360,
    keywords: [
      "women",
      "foundation",
      "party",
      "lipstick"
    ]
  },
  {
    id: "es282347e3-5146-403h-b1cf-57fde02847a955",
    image: "products/Party wear Evening Gown for women.jpg",
    name: "Party wear  Gown for women with designing sleeveless",
    rating: {
      stars: 5,
      count: 596
    },
    pricerupees: 2150,
    keywords: [
      "women",
      "dress",
      "party",
      "gown"
    ]
  },
 {
    id: "es282347e3-5146-403h-b1f3476tcf-57fde02847a955",
    image: "products/purple dress.jpg",
    name: "Red dress - Party wear for Women ",
    rating: {
      stars: 4.5,
      count: 27
    },
    pricerupees: 780,
    keywords: [
      "women",
      "dress",
      "party",
      "gown"
    ]
  },
  {
    id: "es282347e3-513542566-403h-b1cf-57fde02847a955",
    image: "products/Subject NoteBook pack of 4 pcs A5 sheet notebook.jpg",
    name: "Subject NoteBook pack of 4 pcs A5 sheet notebook",
    rating: {
      stars: 4,
      count: 277
    },
    pricerupees: 300,
    keywords: [
      "notebook",
      "note",
      "student",
      "table"
    ]
  },
  {
    id: "es282347e3-5146-403h-b1cf-57fde028477546955",
    image: "products/AnmolMoti Gold Chain 22 KT yellow.jpg",
    name: "AnmolMolti Gold Chain 22KT yellow ",
    rating: {
      stars: 5,
      count: 270
    },
    pricerupees: 2800,
    keywords: [
      "chain",
      "dress",
      "party",
      "jwellery"
    ]
  },
  {
    id: "es282347e3-5146-403h-b1cf-345gyg6t4894b",
    
    image: "products/Spiral Notebook APPLE - A4 size , 400 pages.jpg",
    name: "Spiral Notebook APPLE - A4 size , 400 pages",
    rating: {
      stars: 4.5,
      count: 2785
    },
    pricerupees: 280,
    keywords: [
      "notebook",
      "book",
      "student",
      "table"
    ]
  },
].map((productDetails)=>{

  if(productDetails.type === 'clothing')
  {
    return new Clothing(productDetails )
  }
  return new Product(productDetails);
});

//map( ) creates a new array itt loops through an array
//we can take each value in an array we can run this function on it inside an new array