/* =====================================================================
   SETTINGS  —  your brand's main settings.
   Only change the text between the "quotes". Do not delete commas or quotes.
   After editing: save the file, then refresh the website.
   ===================================================================== */
window.SETTINGS = {

  brandName: "Rosh Perfume",                       // Your brand name
  slogan:    "Make them wanting more",               // Your brand slogan
  siteUrl:   "",                                     // Your website address once you have one

  // WhatsApp business number: country code + number, DIGITS ONLY (no +, spaces or dashes).
  // Egypt example: 01012345678  ->  201012345678
  whatsappNumber: "201277839771",

  instagramUrl: "https://www.instagram.com/rosh.perfume.eg",
  tiktokUrl:    "https://www.tiktok.com/@rosh_perfume",

  currency: "EGP",                                   // Shown after every price

  // IMAGES: write the path WITHOUT .jpg / .png (the site finds your picture itself).
  // To use your own logo: put logo.jpg or logo.png in images/logo/ (same name "logo").
  logo:      "images/logo/logo",
  favicon:   "images/logo/favicon.svg",
  heroImage: "images/hero/hero",

  // Image types the site looks for, in this order. When you only use JPG photos you can
  // shorten this to ["jpg", "svg"] to make pages a little faster.
  imageFormats: ["jpg", "png", "webp", "svg"],

  // BRAND COLORS (any hex color). White luxury palette by default.
  colors: {
    background: "#ffffff",   // page background
    soft:       "#f8f4ee",   // soft beige panels
    champagne:  "#eadfce",   // champagne lines / hover
    taupe:      "#8c7b6b",   // secondary text
    gold:       "#b8975a",   // subtle gold accent
    text:       "#2a211b"    // dark brown text
  },

  // Homepage featured perfumes (use product IDs from products.js, in the order you want).
  // Leave empty [] to show every product marked  featured: true  instead.
  featuredProductIds: ["obsessed", "first-love", "intense", "vanilla-kiss"],

  contact: {
    email:   "ashrafmohamedabdelmoneam@gmail.com",
    phone:   "+20 127 783 9771",
    address: "",   // leave empty "" to hide Location
    hours:   ""     // leave empty "" to hide Hours
  },

  delivery: {
    summary:       "Delivery across Egypt in 2–4 working days.",
    freeOver:      3000,   // free delivery above this order value (0 = never free)
    cairoFee:      60,     // shown as information only; confirmed on WhatsApp
    otherCityFee:  90
  },

  // Payment methods shown on every product page
  payment: "Pay by cash on delivery or InstaPay — confirmed with you on WhatsApp.",

  returns: "Unopened perfumes can be returned within 7 days of delivery.",

  about: ""   // optional extra line on the About page
};
