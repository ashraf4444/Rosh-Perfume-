/* =====================================================================
   PRODUCTS  —  every perfume in your shop lives here.

   HOW TO ADD A PERFUME:  copy one block from  { ...  }, to its closing },
   paste it right after, then change the details. Keep the commas!
   HOW TO REMOVE ONE:     delete its whole block  { ... },
   HOW TO HIDE ONE:       set  available: false  (shows "Sold out").

   id        : unique, lowercase, no spaces (use dashes). Used for the page address.
   category  : "women", "men" or "unisex"
   price     : normal price.   salePrice : discounted price (0 = no sale)
   sizes     : each size has its own price, and "stock" = how many you have (0 hides that size, 1-3 shows "Only N left").
               Update stock here when you sell bottles.
   image     : picture path WITHOUT .jpg/.png  (see README: upload your photo with the same name)
   gallery   : extra pictures (same rule). Delete the line [] contents if you only have one photo.
   *Level numbers (1 to 5) fill the little bars on the product page.
   ===================================================================== */
window.PRODUCTS = [
  {
    id: "obsessed",
    name: "Obsessed",
    category: "men",
    price: 750, salePrice: 0,
    sizes: [
      { size: "30 ml", price: 750, stock: 5 },
      { size: "50 ml", price: 900, stock: 5 }
    ],
    shortDescription: "A decadent blend of fruity sweetness, rich warmth, and irresistible elegance.",
    description: "An indulgent fragrance inspired by the richness of fine aged spirits. Juicy raspberry and luxurious cognac create an enticing opening, followed by an elegant floral heart of Bulgarian rose and cinnamon. As it settles, creamy praline, warm tonka bean, and rich woods create a deep, smooth, and unforgettable finish.",
    notes: { top: ["Raspberry", "Cognac"], heart: ["Bulgarian Rose", "Cinnamon"], base: ["Tonka Bean", "Oak", "Praline"] },
    family: "Fruity Gourmand · Woody · Amber",
    inspiredBy: "Angels' Share Paradis",     // delete this line if you don't want to show it
    longevity: "", longevityLevel: 0,     // optional, example: "8 - 10 hours", level 4
    projection: "", projectionLevel: 0,   // optional, example: "Strong", level 4
    image: "images/products/obsessed",
    gallery: [],              // extra photos, example: ["images/products/obsessed-2"]
    featured: true, bestSeller: false, newArrival: false, available: true
  },
  {
    id: "intense",
    name: "Intense",
    category: "men",
    price: 730, salePrice: 0,
    sizes: [
      { size: "30 ml", price: 730, stock: 4 },
      { size: "50 ml", price: 870, stock: 2 }
    ],
    shortDescription: "Warm, addictive, and confident — a scent that leaves its mark.",
    description: "A bold and captivating fragrance built around warmth and sweetness. It opens with a spicy touch of pink pepper, creating an energetic first impression. Aromatic lavender and sage bring balance and sophistication, while a rich combination of chestnut, vanilla, and amber woods creates a smooth, addictive trail that lingers beautifully.",
    notes: { top: ["Pink Pepper", "Juniper", "Violet Accord"], heart: ["Lavender", "Sage", "Cinnamon", "Iris"], base: ["Vanilla", "Amber Woods", "Chestnut", "Suede"] },
    family: "Ambery Woody · Warm Spicy",
    inspiredBy: "Stronger With You Intensely",     // delete this line if you don't want to show it
    longevity: "", longevityLevel: 0,     // optional, example: "8 - 10 hours", level 4
    projection: "", projectionLevel: 0,   // optional, example: "Strong", level 4
    image: "images/products/intense",
    gallery: [],              // extra photos, example: ["images/products/intense-2"]
    featured: true, bestSeller: false, newArrival: false, available: true
  },
  {
    id: "zahab",
    name: "Zahab",
    category: "men",
    price: 650, salePrice: 0,
    sizes: [
      { size: "30 ml", price: 650, stock: 5 },
      { size: "50 ml", price: 750, stock: 1 }
    ],
    shortDescription: "An intense fusion of freshness, golden sweetness, and sensual warmth.",
    description: "A powerful and seductive fragrance that balances refreshing aromatics with rich gourmand warmth. It opens with an invigorating touch of mint before revealing an aromatic lavender heart. As the fragrance develops, creamy benzoin and tonka bean blend with warm honey-like and tobacco nuances, leaving a deep, smooth, and memorable impression.",
    notes: { top: ["Mint", "Lavender"], heart: ["Benzoin", "Vanilla"], base: ["Tonka Bean", "Honey Accord", "Tobacco Accord"] },
    family: "Amber · Woody Aromatic",
    inspiredBy: "Le Male Elixir",     // delete this line if you don't want to show it
    longevity: "", longevityLevel: 0,     // optional, example: "8 - 10 hours", level 4
    projection: "", projectionLevel: 0,   // optional, example: "Strong", level 4
    image: "images/products/zahab",
    gallery: [],              // extra photos, example: ["images/products/zahab-2"]
    featured: false, bestSeller: false, newArrival: false, available: true
  },
  {
    id: "wild-blue",
    name: "Wild Blue",
    category: "men",
    price: 500, salePrice: 0,
    sizes: [
      { size: "30 ml", price: 500, stock: 2 },
      { size: "50 ml", price: 630, stock: 3 }
    ],
    shortDescription: "Raw freshness meets bold intensity and timeless masculinity.",
    description: "Inspired by the vastness of open landscapes, this fragrance captures the feeling of freedom and confidence. Bright, zesty bergamot creates a refreshing opening, enhanced by a sharp touch of spicy pepper. Beneath its fresh character, ambery woods and ambroxan reveal a smooth, powerful trail that feels clean, distinctive, and effortlessly confident.",
    notes: { top: ["Calabrian Bergamot", "Sichuan Pepper"], heart: ["Elemi", "Aromatic Notes"], base: ["Ambroxan", "Woods", "Amber"] },
    family: "Fresh · Citrus · Woody",
    inspiredBy: "Dior Sauvage",     // delete this line if you don't want to show it
    longevity: "", longevityLevel: 0,     // optional, example: "8 - 10 hours", level 4
    projection: "", projectionLevel: 0,   // optional, example: "Strong", level 4
    image: "images/products/wild-blue",
    gallery: [],              // extra photos, example: ["images/products/wild-blue-2"]
    featured: false, bestSeller: false, newArrival: false, available: true
  },
  {
    id: "first-love",
    name: "1st Love",
    category: "women",
    price: 750, salePrice: 0,
    sizes: [
      { size: "50 ml", price: 750, stock: 4 }
    ],
    shortDescription: "A bold expression of freedom, wrapped in floral elegance and sensual warmth.",
    description: "A sophisticated fragrance that celebrates confidence and individuality. The vibrant freshness of lavender meets the luminous sweetness of orange blossom, creating a striking contrast between aromatic freshness and delicate florals. As it unfolds, warm vanilla adds depth and sensuality, leaving an elegant, radiant, and unforgettable signature.",
    notes: { top: ["Mandarin", "Lavender", "Blackcurrant"], heart: ["Orange Blossom", "Jasmine"], base: ["Madagascar Vanilla", "Musk", "Amber"] },
    family: "Floral · Aromatic · Amber",
    inspiredBy: "YSL Libre EDP",     // delete this line if you don't want to show it
    longevity: "", longevityLevel: 0,     // optional, example: "8 - 10 hours", level 4
    projection: "", projectionLevel: 0,   // optional, example: "Strong", level 4
    image: "images/products/first-love",
    gallery: [],              // extra photos, example: ["images/products/first-love-2"]
    featured: true, bestSeller: false, newArrival: false, available: true
  },
  {
    id: "vanilla-kiss",
    name: "Vanilla Kiss",
    category: "women",
    price: 750, salePrice: 0,
    sizes: [
      { size: "50 ml", price: 750, stock: 3 }
    ],
    shortDescription: "A delicious embrace of creamy vanilla, golden sweetness, and sensual warmth.",
    description: "A beautifully addictive fragrance centered around the irresistible richness of vanilla. Soft vanilla orchid and creamy jasmine create a delicate floral opening, while sweet tonka bean and brown sugar bring a warm, comforting sweetness. The fragrance settles into a rich blend of amber woods, musk, and patchouli, creating a smooth and captivating finish.",
    notes: { top: ["Vanilla Orchid", "Jasmine"], heart: ["Brown Sugar", "Tonka Bean"], base: ["Amber", "Amberwood", "Musk", "Patchouli"] },
    family: "Warm Gourmand · Vanilla · Amber",
    inspiredBy: "Kayali Vanilla | 28",     // delete this line if you don't want to show it
    longevity: "", longevityLevel: 0,     // optional, example: "8 - 10 hours", level 4
    projection: "", projectionLevel: 0,   // optional, example: "Strong", level 4
    image: "images/products/vanilla-kiss",
    gallery: [],              // extra photos, example: ["images/products/vanilla-kiss-2"]
    featured: true, bestSeller: false, newArrival: false, available: true
  }
];
