/* =====================================================================
   CONTENT  —  all the words on your website.
   Change the text between the "quotes". Do not delete commas or quotes.
   If your text contains a double quote ", write it like this: \"
   ===================================================================== */
window.CONTENT = {

  announcement: "Complimentary delivery on orders over 3,000 EGP",

  nav: { home: "Home", shop: "Shop", about: "Our Story", contact: "Contact", faq: "FAQ", cart: "Cart" },

  hero: {
    eyebrow: "Rosh Perfume",
    heading: "Make them wanting more",
    text: "Distinctive fragrances designed to leave a lasting impression.",
    button: "Shop Now", buttonLink: "shop.html",
    button2: "Our Story", button2Link: "about.html"
  },

  sections: {
    featured:    { title: "Featured Fragrances", text: "Our signature perfumes, chosen for you." },
    collections: { title: "Shop by Collection", text: "Find the fragrance that feels like you." },
    bestSellers: { title: "Best Sellers", text: "The perfumes our customers come back for." },
    newArrivals: { title: "New Arrivals", text: "Freshly added to the collection." },
    why:         { title: "Why Choose Our Fragrances" },
    testimonials:{ title: "Words from Our Customers" },
    howToOrder:  { title: "How Ordering Works", text: "Simple, personal and secure — you order directly with us on WhatsApp." },
    instagram:   { title: "Follow Us on Instagram", text: "Join our world of fragrance.", button: "Follow on Instagram" },
    newsletter:  { title: "Be the first to know", text: "New launches and private offers, sent personally on WhatsApp.", button: "Join on WhatsApp", message: "Hello! Please add me to your list for new fragrances and offers." }
  },

  collections: [
    { title: "For Her",  text: "Floral, radiant and soft.",     image: "images/collections/women",  link: "shop.html?cat=women"  },
    { title: "For Him",  text: "Deep, woody and confident.",    image: "images/collections/men",    link: "shop.html?cat=men"    },
    { title: "Unisex",   text: "Shared by everyone.",           image: "images/collections/unisex", link: "shop.html?cat=unisex" }
  ],

  story: {
    title: "The Art of Leaving an Impression",
    paragraphs: [
      "We believe a fragrance is more than a scent — it's an identity, a memory, and a statement without words.",
      "Our brand was created with one vision: to bring exceptional fragrance experiences into everyday life. We carefully select captivating scent profiles, pay attention to every detail, and create fragrances designed to make every moment memorable.",
      "Because true luxury isn't just what you wear. It's what people remember."
    ],
    button: "Read Our Story", link: "about.html",
    image: "images/brand/story"
  },

  why: [
    { title: "Exceptional Quality", text: "Carefully selected fragrance ingredients and attention to every detail." },
    { title: "Distinctive Scents", text: "Beautifully crafted fragrance experiences for every personality and occasion." },
    { title: "Lasting Impressions", text: "Fragrances selected to leave a memorable trail." },
    { title: "Luxury Within Reach", text: "An elevated fragrance experience at a price that makes sense." }
  ],

  // Real customer reviews. Add or remove blocks the same way as products.
  testimonials: [
    { name: "Mohamed Ahmed", text: "I bought Intense and it performs like a beast." },
    { name: "Ali Nabil", text: "The 2 perfumes I have tried are Intense and Obsessed and they are really high quality and long lasting." },
    { name: "Salah Wesam", text: "All perfumes are really blind buy safe. I love this brand." }
  ],

  orderSteps: [
    { title: "Choose", text: "Add your favourite fragrances to the cart." },
    { title: "Send on WhatsApp", text: "We prepare your order message — you press Send." },
    { title: "Confirm", text: "We confirm your details, delivery and payment with you." },
    { title: "Receive", text: "Your perfume is delivered to your door." }
  ],

  shop: { title: "The Collection", text: "Browse all fragrances.", searchPlaceholder: "Search by name, note or family", empty: "No fragrances match your search. Try another word or clear the filters." },

  cart: {
    title: "Your Cart", empty: "Your cart is empty.", emptyButton: "Start Shopping",
    continue: "Continue Shopping",
    whatsappButton: "Complete Your Order on WhatsApp",
    note: "This opens WhatsApp with your order ready to send. Your order is only placed once you press Send in WhatsApp.",
    deliveryNote: "Delivery fee is confirmed with you on WhatsApp."
  },

  about: {
    title: "Our Story",
    intro: "The Art of Leaving an Impression",
    paragraphs: [
      "We believe a fragrance is more than a scent — it's an identity, a memory, and a statement without words.",
      "Our brand was created with one vision: to bring exceptional fragrance experiences into everyday life. We carefully select captivating scent profiles, pay attention to every detail, and create fragrances designed to make every moment memorable.",
      "Because true luxury isn't just what you wear. It's what people remember."
    ],
    values: [
      { title: "Character", text: "Scents with a personality you can wear." },
      { title: "Quality", text: "Carefully selected ingredients and attention to detail." },
      { title: "Service", text: "A personal experience from first message to delivery." }
    ],
    image: "images/brand/story"
  },

  contact: {
    title: "Contact Us",
    intro: "We would love to help you find your signature scent. Message us any time.",
    formTitle: "Send us a message on WhatsApp",
    formButton: "Send on WhatsApp"
  },

  faq: {
    title: "Frequently Asked Questions",
    items: [
      { q: "How do I place an order?", a: "Add perfumes to your cart and press “Complete Your Order on WhatsApp”. Your order message opens in WhatsApp — press Send and we will confirm everything with you." },
      { q: "Which payment methods do you accept?", a: "We accept cash on delivery (COD) and InstaPay. We confirm everything with you on WhatsApp." },
      { q: "How long does delivery take?", a: "Delivery across Egypt usually takes 2–4 working days. See our Delivery & Returns page for details." },
      { q: "Can I return a perfume?", a: "Unopened perfumes can be returned within 7 days. See our Delivery & Returns page." },
      { q: "Are your fragrances authentic?", a: "Our fragrances are inspired by well-known scent profiles. They are not the original designer products." }
    ]
  },

  footer: {
    text: "Make them wanting more.",
    rights: "All rights reserved.",
    columns: {
      shop: "Shop", help: "Help", legal: "Legal", follow: "Follow"
    }
  },

  /* Legal pages — these are TEMPLATES. Please review and adapt them to your business. */
  policies: {
    privacy: {
      title: "Privacy Policy",
      sections: [
        { h: "What we collect", p: "We do not collect personal data on this website. Your cart is stored only in your own browser. When you send an order on WhatsApp, we receive the details you choose to share in that message." },
        { h: "How we use it", p: "We use the details you send us only to prepare, confirm and deliver your order and to answer your questions." },
        { h: "Your choices", p: "You can ask us at any time to delete the conversation and any details you shared. Contact us on WhatsApp or by email." }
      ]
    },
    terms: {
      title: "Terms & Conditions",
      sections: [
        { h: "Orders", p: "An order is only placed after you send your order message on WhatsApp and we confirm it with you. Prices are shown in Egyptian pounds (EGP)." },
        { h: "Availability and prices", p: "We may update prices and availability at any time. We will confirm the final price and availability with you before you pay." },
        { h: "Payment", p: "We accept cash on delivery (COD) and InstaPay. Details are confirmed with you on WhatsApp." },
        { h: "Contact", p: "Questions about these terms? Contact us using the details on the Contact page." }
      ]
    },
    delivery: {
      title: "Delivery & Returns",
      sections: [
        { h: "Delivery", p: "Delivery is available across Egypt. Delivery times and fees are listed below and confirmed with you on WhatsApp." },
        { h: "Returns", p: "Unopened perfumes in original packaging can be returned within 7 days of delivery. Opened fragrances cannot be returned for hygiene reasons unless they arrive damaged or incorrect." },
        { h: "Damaged or wrong items", p: "If your order arrives damaged or incorrect, message us on WhatsApp within 48 hours with photos and we will make it right." }
      ]
    }
  }
};
