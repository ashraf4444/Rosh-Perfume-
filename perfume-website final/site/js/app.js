/* =====================================================================
   app.js — the engine of the website. You do NOT need to edit this file.
   It reads settings.js, products.js and content.js and builds every page.
   ===================================================================== */
(function () {
  "use strict";
  var S = window.SETTINGS, P = window.PRODUCTS, C = window.CONTENT;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var page = document.body.getAttribute("data-page");
  var CART_KEY = "cart_" + S.brandName.toLowerCase().replace(/[^a-z0-9]/g, "");

  /* ---------- helpers ---------- */
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { return Number(n).toLocaleString("en-US") + " " + S.currency; }
  function find(id) { return P.filter(function (p) { return p.id === id; })[0]; }
  function sizesOf(p) {
    return (p.sizes && p.sizes.length ? p.sizes : [{ size: "Standard" }]).map(function (s) {
      if (typeof s === "string") s = { size: s };
      var price = s.price != null ? s.price : p.price;
      var sale = s.salePrice != null ? s.salePrice : (s.price != null ? 0 : p.salePrice);
      var onSale = sale > 0 && sale < price;
      return { size: s.size, price: price, sale: onSale ? sale : 0, unit: onSale ? sale : price, stock: s.stock != null ? s.stock : null };
    });
  }
  function inStock(p) { return p.available !== false && sizesOf(p).some(function (s) { return s.stock == null || s.stock > 0; }); }
  function fromPrice(p) { return sizesOf(p).reduce(function (a, b) { return b.unit < a.unit ? b : a; }); }
  function isSale(p) { return sizesOf(p).some(function (s) { return s.sale > 0; }); }
  function priceHTML(s) { return s.sale ? '<span class="now">' + money(s.sale) + '</span> <s class="was">' + money(s.price) + "</s>" : '<span class="now">' + money(s.price) + "</span>"; }
  var catName = { women: "Women", men: "Men", unisex: "Unisex" };

  /* ---------- images: finds .jpg/.png/.webp/.svg automatically ---------- */
  var FORMATS = S.imageFormats || ["jpg", "png", "webp", "svg"];
  var memo = {};
  function img(base, alt, cls, eager) {
    if (!base) return "";
    var hasExt = /\.(jpe?g|png|webp|svg|gif|avif)$/i.test(base);
    var i = hasExt ? 0 : (memo[base] != null ? memo[base] : 0);
    var src = hasExt ? base : base + "." + FORMATS[i];
    return '<img src="' + esc(src) + '" alt="' + esc(alt || "") + '" class="' + (cls || "") + '" data-base="' + esc(base) + '" data-i="' + i + '"' + (hasExt ? ' data-fixed="1"' : "") + (eager ? "" : ' loading="lazy"') + ' decoding="async">';
  }
  document.addEventListener("error", function (e) {
    var el = e.target; if (!el || el.tagName !== "IMG" || !el.dataset.base) return;
    if (el.dataset.fixed) { el.classList.add("img-missing"); return; }
    var i = parseInt(el.dataset.i, 10) + 1;
    if (i < FORMATS.length) { el.dataset.i = i; el.src = el.dataset.base + "." + FORMATS[i]; }
    else { el.classList.add("img-missing"); if (el.dataset.logo) el.replaceWith(document.createTextNode(S.brandName)); }
  }, true);
  document.addEventListener("load", function (e) {
    var el = e.target; if (!el || el.tagName !== "IMG" || !el.dataset.base || el.dataset.fixed) return;
    memo[el.dataset.base] = parseInt(el.dataset.i, 10);
  }, true);

  /* ---------- colors ---------- */
  var root = document.documentElement.style, col = S.colors || {};
  [["background", "--bg"], ["soft", "--soft"], ["champagne", "--champagne"], ["taupe", "--taupe"], ["gold", "--gold"], ["text", "--text"]].forEach(function (m) { if (col[m[0]]) root.setProperty(m[1], col[m[0]]); });

  /* ---------- cart ---------- */
  function getCart() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; } }
  function saveCart(c) { try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) {} updateBadge(); }
  function addToCart(id, size, qty) {
    var p = find(id); if (!p || !inStock(p)) return;
    var sz = sizesOf(p).filter(function (s) { return s.size === size; })[0], max = sz && sz.stock != null ? sz.stock : 99;
    var c = getCart(), line = c.filter(function (l) { return l.id === id && l.size === size; })[0];
    if (line) line.qty = Math.min(max, line.qty + qty); else c.push({ id: id, size: size, qty: Math.min(max, qty) });
    saveCart(c);
    toast(p.name + " (" + size + ") added to your cart", true);
  }
  function cartLines() {
    return getCart().map(function (l) {
      var p = find(l.id); if (!p) return null;
      var sz = sizesOf(p).filter(function (s) { return s.size === l.size; })[0]; if (!sz) return null;
      return { p: p, size: sz, qty: l.qty, total: sz.unit * l.qty };
    }).filter(Boolean);
  }
  function cartTotal() { return cartLines().reduce(function (a, l) { return a + l.total; }, 0); }
  function updateBadge() {
    var n = getCart().reduce(function (a, l) { return a + l.qty; }, 0);
    $$(".cart-count").forEach(function (b) { b.textContent = n; b.hidden = n === 0; });
  }

  /* ---------- WhatsApp ---------- */
  function waLink(text) { return "https://wa.me/" + String(S.whatsappNumber).replace(/\D/g, "") + "?text=" + encodeURIComponent(text); }
  function orderMessage(lines) {
    var m = "Hello " + S.brandName + "! I would like to order:\n\n", total = 0;
    lines.forEach(function (l, i) {
      total += l.total;
      m += (i + 1) + ") " + l.p.name + " — " + l.size.size + "\n    " + l.qty + " × " + money(l.size.unit) + " = " + money(l.total) + "\n";
    });
    m += "\nOrder total: " + money(total) + "\n(Delivery fee to be confirmed)\n\nMy details:\nName: \nAddress: \nPreferred payment method: \n\nThank you!";
    return m;
  }

  /* ---------- toast ---------- */
  function toast(msg, withLink) {
    var t = $("#toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.innerHTML = esc(msg) + (withLink ? ' <a href="cart.html">View cart</a>' : "");
    t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove("show"); }, 3600);
  }

  /* ---------- header & footer ---------- */
  function renderChrome() {
    var n = C.nav, cur = page === "product" ? "shop" : page;
    function link(href, key, label) { return '<a href="' + href + '"' + (cur === key ? ' class="active" aria-current="page"' : "") + ">" + label + "</a>"; }
    var navLinks = link("index.html", "home", n.home) + link("shop.html", "shop", n.shop) + link("about.html", "about", n.about) + link("contact.html", "contact", n.contact);
    $("#site-header").innerHTML =
      '<div class="announce">' + esc(C.announcement) + "</div>" +
      '<header class="header"><div class="wrap header-in">' +
      '<button class="icon-btn burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>' +
      '<nav class="nav nav-left" aria-label="Main">' + navLinks + "</nav>" +
      '<a class="logo" href="index.html" aria-label="' + esc(S.brandName) + ' home">' + img(S.logo, S.brandName, "", true).replace('<img ', '<img data-logo="1" ') + "</a>" +
      '<div class="head-actions"><a class="icon-btn" href="shop.html?search=1" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg></a>' +
      '<a class="icon-btn" href="cart.html" aria-label="Cart"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg><span class="cart-count" hidden>0</span></a></div>' +
      "</div></header>" +
      '<div class="drawer" id="drawer" aria-hidden="true"><nav>' + navLinks + link("faq.html", "faq", C.nav.faq) + link("cart.html", "cart", C.nav.cart) + '</nav><div class="drawer-social"><a href="' + esc(S.instagramUrl) + '" target="_blank" rel="noopener">Instagram</a><a href="' + esc(S.tiktokUrl) + '" target="_blank" rel="noopener">TikTok</a></div></div>';
    var b = $(".burger"), d = $("#drawer");
    b.addEventListener("click", function () { var o = d.classList.toggle("open"); b.setAttribute("aria-expanded", o); d.setAttribute("aria-hidden", !o); document.body.classList.toggle("no-scroll", o); });
    d.addEventListener("click", function (e) { if (e.target.tagName === "A") { d.classList.remove("open"); document.body.classList.remove("no-scroll"); } });

    var f = C.footer.columns;
    $("#site-footer").innerHTML =
      '<footer class="footer"><div class="wrap footer-grid">' +
      '<div class="f-brand"><div class="f-name">' + esc(S.brandName) + "</div><p>" + esc(C.footer.text) + "</p>" +
      '<div class="social"><a href="' + esc(S.instagramUrl) + '" target="_blank" rel="noopener">Instagram</a><a href="' + esc(S.tiktokUrl) + '" target="_blank" rel="noopener">TikTok</a><a href="' + waLink("Hello " + S.brandName + "!") + '" target="_blank" rel="noopener">WhatsApp</a></div></div>' +
      "<div><h4>" + f.shop + '</h4><a href="shop.html">All fragrances</a><a href="shop.html?cat=women">Women</a><a href="shop.html?cat=men">Men</a><a href="shop.html?cat=unisex">Unisex</a><a href="shop.html?cat=bestseller">Best sellers</a></div>' +
      "<div><h4>" + f.help + '</h4><a href="about.html">Our Story</a><a href="contact.html">Contact</a><a href="faq.html">FAQ</a><a href="delivery-returns.html">Delivery &amp; Returns</a><a href="cart.html">Cart</a></div>' +
      "<div><h4>" + f.legal + '</h4><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a><a href="delivery-returns.html">Delivery &amp; Returns</a></div>' +
      "</div>" +
      '<div class="wrap f-bottom"><span>© ' + new Date().getFullYear() + " " + esc(S.brandName) + ". " + esc(C.footer.rights) + "</span><span>" + esc(S.contact.email) + " · " + esc(S.contact.phone) + "</span></div></footer>";
    var fav = $('link[rel="icon"]'); if (fav) fav.href = S.favicon;
  }

  /* ---------- reusable pieces ---------- */
  function secHead(s, center) { return '<div class="sec-head reveal' + (center === false ? "" : " center") + '"><h2>' + esc(s.title) + "</h2>" + (s.text ? "<p>" + esc(s.text) + "</p>" : "") + "</div>"; }
  function badges(p) {
    var b = "";
    if (!inStock(p)) b += '<span class="badge dark">Sold out</span>';
    else { if (p.bestSeller) b += '<span class="badge">Best Seller</span>'; if (p.newArrival) b += '<span class="badge">New</span>'; if (isSale(p)) b += '<span class="badge sale">Sale</span>'; }
    return b;
  }
  function card(p) {
    var f = fromPrice(p), multi = sizesOf(p).length > 1;
    return '<article class="card reveal' + (!inStock(p) ? " soldout" : "") + '">' +
      '<div class="card-media"><a class="card-img" href="product.html?id=' + encodeURIComponent(p.id) + '" aria-label="' + esc(p.name) + '">' + img(p.image, p.name) + '<div class="badges">' + badges(p) + "</div></a>" +
      '<button class="qv-btn" data-qv="' + esc(p.id) + '">Quick view</button></div>' +
      '<div class="card-body"><div class="card-meta">' + esc(p.family || catName[p.category] || "") + '</div><h3><a href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + "</a></h3>" +
      '<div class="price">' + (multi ? '<span class="from">From</span> ' : "") + priceHTML(f) + "</div></div></article>";
  }
  function grid(list) { return '<div class="grid">' + list.map(card).join("") + "</div>"; }
  function pageHead(title, sub) { return '<section class="page-head"><div class="wrap narrow center reveal"><h1>' + esc(title) + "</h1>" + (sub ? "<p>" + esc(sub) + "</p>" : "") + "</div></section>"; }

  /* ---------- quick view ---------- */
  function openQuickView(id) {
    var p = find(id); if (!p) return;
    var m = $("#qv"); if (m) m.remove();
    m = document.createElement("div"); m.id = "qv"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    m.innerHTML = '<div class="modal-box"><button class="modal-x" aria-label="Close">×</button><div class="modal-img">' + img(p.image, p.name, "", true) + '</div><div class="modal-info">' + purchaseHTML(p, true) + "</div></div>";
    document.body.appendChild(m); document.body.classList.add("no-scroll");
    function close() { m.remove(); document.body.classList.remove("no-scroll"); document.removeEventListener("keydown", esc2); }
    function esc2(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", esc2);
    m.addEventListener("click", function (e) { if (e.target === m || e.target.classList.contains("modal-x")) close(); });
    wirePurchase(m, p, close); m.querySelector(".modal-x").focus();
  }
  document.addEventListener("click", function (e) { var b = e.target.closest("[data-qv]"); if (b) openQuickView(b.getAttribute("data-qv")); });

  /* purchase block (size, qty, add to cart, WhatsApp) shared by quick view + product page */
  function purchaseHTML(p, compact) {
    var sizes = sizesOf(p), ok = inStock(p), first = Math.max(0, sizes.map(function (s) { return s.stock !== 0; }).indexOf(true));
    return (compact ? '<div class="card-meta">' + esc(p.family || "") + "</div><h2>" + esc(p.name) + "</h2>" : "") +
      '<div class="price big" data-price></div><p class="lead">' + esc(p.shortDescription || "") + "</p>" +
      '<div class="stock ' + (ok ? "in" : "out") + '"><i></i>' + (ok ? "In stock" : "Currently sold out") + "</div>" +
      '<div class="field"><span class="label">Size</span><div class="sizes" role="radiogroup" aria-label="Size">' +
      sizes.map(function (s, i) { return '<button type="button" role="radio" class="size' + (i === first ? " on" : "") + '"' + (s.stock === 0 ? " disabled" : "") + ' data-size="' + esc(s.size) + '" aria-checked="' + (i === first) + '">' + esc(s.size) + "</button>"; }).join("") + '</div><p class="stock-note" data-stock></p></div>' +
      '<div class="field"><span class="label">Quantity</span><div class="qty"><button type="button" data-q="-1" aria-label="Decrease">−</button><input type="number" value="1" min="1" max="99" aria-label="Quantity"><button type="button" data-q="1" aria-label="Increase">+</button></div></div>' +
      '<div class="buy"><button type="button" class="btn dark" data-add ' + (ok ? "" : "disabled") + ">" + (ok ? "Add to Cart" : "Sold out") + '</button>' +
      '<a class="btn ghost" data-wa target="_blank" rel="noopener"' + (ok ? "" : ' hidden') + ">Order via WhatsApp</a></div>" +
      (compact ? '<a class="text-link" href="product.html?id=' + encodeURIComponent(p.id) + '">View full details</a>' : "");
  }
  function wirePurchase(box, p, after) {
    var sizes = sizesOf(p), cur = sizes[Math.max(0, sizes.map(function (s) { return s.stock !== 0; }).indexOf(true))], qty = $("input", box);
    function refresh() {
      var max = cur.stock != null ? Math.max(1, cur.stock) : 99, q = Math.max(1, Math.min(max, parseInt(qty.value, 10) || 1)); qty.value = q;
      var sn = $("[data-stock]", box); if (sn) sn.textContent = cur.stock != null && cur.stock > 0 && cur.stock <= 3 ? "Only " + cur.stock + " left in this size" : "";
      $("[data-price]", box).innerHTML = priceHTML(cur);
      var wa = $("[data-wa]", box); if (wa) wa.href = waLink(orderMessage([{ p: p, size: cur, qty: q, total: cur.unit * q }]));
    }
    $$(".size", box).forEach(function (b) { b.addEventListener("click", function () {
      cur = sizes.filter(function (s) { return s.size === b.getAttribute("data-size"); })[0];
      $$(".size", box).forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); }); refresh(); }); });
    $$("[data-q]", box).forEach(function (b) { b.addEventListener("click", function () { qty.value = (parseInt(qty.value, 10) || 1) + parseInt(b.getAttribute("data-q"), 10); refresh(); }); });
    qty.addEventListener("change", refresh);
    $("[data-add]", box).addEventListener("click", function () { addToCart(p.id, cur.size, parseInt(qty.value, 10) || 1); if (after) after(); });
    refresh();
  }

  /* ---------- PAGES ---------- */
  var pages = {};

  pages.home = function () {
    var h = C.hero, s = C.sections;
    var feat = (S.featuredProductIds && S.featuredProductIds.length) ? S.featuredProductIds.map(find).filter(Boolean) : P.filter(function (p) { return p.featured; });
    var best = P.filter(function (p) { return p.bestSeller; }).slice(0, 4), fresh = P.filter(function (p) { return p.newArrival; }).slice(0, 4);
    var out = '<section class="hero"><div class="hero-bg">' + img(S.heroImage, "", "", true) + '</div><div class="wrap hero-in"><div class="hero-text">' +
      '<p class="eyebrow">' + esc(h.eyebrow) + "</p><h1>" + esc(h.heading) + "</h1><p class=\"hero-p\">" + esc(h.text) + "</p>" +
      '<div class="hero-btns"><a class="btn dark" href="' + esc(h.buttonLink) + '">' + esc(h.button) + '</a><a class="btn ghost" href="' + esc(h.button2Link) + '">' + esc(h.button2) + "</a></div></div></div></section>";
    out += '<section class="section wrap">' + secHead(s.featured) + grid(feat) + '<div class="center more"><a class="btn ghost" href="shop.html">' + esc(C.nav.shop) + "</a></div></section>";
    out += '<section class="section soft"><div class="wrap">' + secHead(s.collections) + '<div class="collections">' + C.collections.map(function (c) {
      return '<a class="coll reveal" href="' + esc(c.link) + '">' + img(c.image, c.title) + '<div class="coll-text"><h3>' + esc(c.title) + "</h3><p>" + esc(c.text) + "</p></div></a>"; }).join("") + "</div></div></section>";
    if (best.length) out += '<section class="section wrap">' + secHead(s.bestSellers) + grid(best) + "</section>";
    var st = C.story;
    out += '<section class="section soft"><div class="wrap split"><div class="split-img reveal">' + img(st.image, st.title) + '</div><div class="split-text reveal"><h2>' + esc(st.title) + "</h2>" +
      st.paragraphs.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + '<a class="btn ghost" href="' + esc(st.link) + '">' + esc(st.button) + "</a></div></div></section>";
    if (fresh.length) out += '<section class="section wrap">' + secHead(s.newArrivals) + grid(fresh) + "</section>";
    out += '<section class="section wrap">' + secHead(s.why) + '<div class="why">' + C.why.map(function (w) { return '<div class="why-item reveal"><h3>' + esc(w.title) + "</h3><p>" + esc(w.text) + "</p></div>"; }).join("") + "</div></section>";
    out += '<section class="section soft"><div class="wrap">' + secHead(s.testimonials) + '<div class="quotes">' + C.testimonials.map(function (t) {
      return '<figure class="quote reveal"><blockquote>' + esc(t.text) + "</blockquote><figcaption>" + esc(t.name) + (t.sample ? '<em class="sample">Sample review — replace with a real one</em>' : "") + "</figcaption></figure>"; }).join("") + "</div></div></section>";
    out += '<section class="section wrap">' + secHead(s.howToOrder) + '<ol class="steps">' + C.orderSteps.map(function (t) { return '<li class="reveal"><h3>' + esc(t.title) + "</h3><p>" + esc(t.text) + "</p></li>"; }).join("") + "</ol></section>";
    out += '<section class="section wrap">' + secHead(s.instagram) + '<div class="insta">' + [1, 2, 3, 4, 5, 6].map(function (i) {
      return '<a class="reveal" href="' + esc(S.instagramUrl) + '" target="_blank" rel="noopener" aria-label="Instagram">' + img("images/brand/insta-" + i, "Instagram photo " + i) + "</a>"; }).join("") +
      '</div><div class="center more"><a class="btn ghost" href="' + esc(S.instagramUrl) + '" target="_blank" rel="noopener">' + esc(s.instagram.button) + "</a></div></section>";
    out += '<section class="section news"><div class="wrap narrow center reveal"><h2>' + esc(s.newsletter.title) + "</h2><p>" + esc(s.newsletter.text) + '</p><a class="btn dark" target="_blank" rel="noopener" href="' + waLink(s.newsletter.message) + '">' + esc(s.newsletter.button) + "</a></div></section>";
    return out;
  };

  pages.shop = function () {
    var out = pageHead(C.shop.title, C.shop.text) + '<section class="wrap shop">' +
      '<div class="toolbar"><div class="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg><input id="q" type="search" placeholder="' + esc(C.shop.searchPlaceholder) + '" aria-label="Search"></div>' +
      '<label class="sort"><span>Sort</span><select id="sort"><option value="">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="az">Name: A – Z</option></select></label></div>' +
      '<div class="chips" id="chips">' + [["all", "All"], ["women", "Women"], ["men", "Men"], ["unisex", "Unisex"], ["bestseller", "Best Sellers"], ["new", "New Arrivals"]].map(function (c) { return '<button class="chip" data-cat="' + c[0] + '">' + c[1] + "</button>"; }).join("") +
      '</div><p class="count" id="count" aria-live="polite"></p><div id="results"></div></section>';
    setTimeout(function () {
      var params = new URLSearchParams(location.search), cat = params.get("cat") || "all", q = $("#q"), sort = $("#sort");
      q.value = params.get("q") || ""; if (params.get("search")) q.focus();
      function run() {
        var term = q.value.trim().toLowerCase(), list = P.filter(function (p) {
          if (cat === "bestseller" && !p.bestSeller) return false; if (cat === "new" && !p.newArrival) return false;
          if (["women", "men", "unisex"].indexOf(cat) > -1 && p.category !== cat) return false;
          if (!term) return true;
          var n = p.notes || {}, hay = [p.name, p.family, p.category, p.shortDescription].concat(n.top || [], n.heart || [], n.base || []).join(" ").toLowerCase();
          return hay.indexOf(term) > -1;
        });
        if (sort.value === "low") list.sort(function (a, b) { return fromPrice(a).unit - fromPrice(b).unit; });
        if (sort.value === "high") list.sort(function (a, b) { return fromPrice(b).unit - fromPrice(a).unit; });
        if (sort.value === "az") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
        $$(".chip").forEach(function (c) { c.classList.toggle("on", c.getAttribute("data-cat") === cat); });
        $("#count").textContent = list.length + (list.length === 1 ? " fragrance" : " fragrances");
        $("#results").innerHTML = list.length ? grid(list) : '<p class="empty">' + esc(C.shop.empty) + "</p>";
        reveal();
      }
      q.addEventListener("input", run); sort.addEventListener("change", run);
      $("#chips").addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (b) { cat = b.getAttribute("data-cat"); run(); } });
      run();
    }, 0);
    return out;
  };

  pages.product = function () {
    var id = new URLSearchParams(location.search).get("id"), p = find(id);
    if (!p) return pageHead("Fragrance not found", "This perfume is not available.") + '<div class="center more section"><a class="btn dark" href="shop.html">Back to shop</a></div>';
    document.title = p.name + " — " + S.brandName;
    var md = $('meta[name="description"]'); if (md) md.content = p.shortDescription || p.name;
    var imgs = [p.image].concat(p.gallery || []).filter(function (v, i, a) { return v && a.indexOf(v) === i; });
    var n = p.notes || {};
    function bar(l) { var s = ""; for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= l ? "on" : "") + '"></i>'; return '<span class="bar" aria-hidden="true">' + s + "</span>"; }
    function notes(t, a) { return a && a.length ? '<div class="note"><h4>' + t + "</h4><p>" + a.map(esc).join(", ") + "</p></div>" : ""; }
    var rel = P.filter(function (x) { return x.id !== p.id; }).map(function (x) { return { x: x, s: (x.category === p.category ? 2 : 0) + (x.family && p.family && x.family.split(" ")[0] === p.family.split(" ")[0] ? 1 : 0) }; })
      .sort(function (a, b) { return b.s - a.s; }).slice(0, 4).map(function (r) { return r.x; });
    var out = '<section class="wrap pdp"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <span>' + esc(p.name) + "</span></nav>" +
      '<div class="pdp-grid"><div class="gallery"><div class="g-main" id="gmain">' + img(imgs[0], p.name, "", true) + '<div class="badges">' + badges(p) + "</div></div>" +
      (imgs.length > 1 ? '<div class="thumbs">' + imgs.map(function (g, i) { return '<button class="thumb' + (i === 0 ? " on" : "") + '" data-g="' + esc(g) + '" aria-label="Photo ' + (i + 1) + '">' + img(g, "", "", true) + "</button>"; }).join("") + "</div>" : "") + "</div>" +
      '<div class="pdp-info"><div class="card-meta">' + esc(catName[p.category] || "") + (p.family ? " · " + esc(p.family) : "") + "</div><h1>" + esc(p.name) + "</h1><div id=\"buybox\">" + purchaseHTML(p, false) + "</div>" +
      '<ul class="perks"><li>' + esc(S.delivery.summary) + "</li><li>" + esc(S.returns) + "</li><li>" + esc(S.payment || "Payment is confirmed with you on WhatsApp.") + "</li></ul></div></div>" +
      '<div class="pdp-detail"><div class="reveal"><h2>The Fragrance</h2><p>' + esc(p.description) + "</p></div>" +
      '<div class="reveal"><h2>Notes</h2><div class="notes">' + notes("Top", n.top) + notes("Heart", n.heart) + notes("Base", n.base) + "</div></div>" +
      '<div class="reveal"><h2>Details</h2><dl class="perf">' + (p.family ? "<div><dt>Fragrance family</dt><dd>" + esc(p.family) + "</dd></div>" : "") + (p.longevity ? "<div><dt>Longevity</dt><dd>" + bar(p.longevityLevel || 0) + " " + esc(p.longevity) + "</dd></div>" : "") + (p.projection ? "<div><dt>Projection</dt><dd>" + bar(p.projectionLevel || 0) + " " + esc(p.projection) + "</dd></div>" : "") + (p.inspiredBy ? "<div><dt>Inspired by</dt><dd>" + esc(p.inspiredBy) + "</dd></div>" : "") + "</dl></div></div></section>" +
      (rel.length ? '<section class="section soft"><div class="wrap">' + secHead({ title: "You May Also Love" }) + grid(rel) + "</div></section>" : "");
    setTimeout(function () {
      wirePurchase($("#buybox"), p);
      $$(".thumb").forEach(function (t) { t.addEventListener("click", function () {
        $$(".thumb").forEach(function (x) { x.classList.toggle("on", x === t); });
        var m = $("#gmain img"); m.outerHTML = img(t.getAttribute("data-g"), p.name, "", true); }); });
    }, 0);
    return out;
  };

  pages.cart = function () {
    var T = C.cart, out = pageHead(T.title) + '<section class="wrap cart" id="cartbox"></section>';
    setTimeout(function () {
      var box = $("#cartbox");
      function draw() {
        var lines = cartLines();
        if (!lines.length) { box.innerHTML = '<div class="center empty-cart"><p>' + esc(T.empty) + '</p><a class="btn dark" href="shop.html">' + esc(T.emptyButton) + "</a></div>"; return; }
        var total = cartTotal(), free = S.delivery.freeOver > 0 && total >= S.delivery.freeOver;
        box.innerHTML = '<div class="cart-grid"><ul class="lines">' + lines.map(function (l, i) {
          return '<li class="line"><a class="line-img" href="product.html?id=' + encodeURIComponent(l.p.id) + '">' + img(l.p.image, l.p.name, "", true) + "</a>" +
            '<div class="line-info"><h3><a href="product.html?id=' + encodeURIComponent(l.p.id) + '">' + esc(l.p.name) + "</a></h3><p class=\"card-meta\">" + esc(l.size.size) + " · " + money(l.size.unit) + "</p>" +
            '<div class="qty small"><button data-i="' + i + '" data-d="-1" aria-label="Decrease">−</button><span>' + l.qty + '</span><button data-i="' + i + '" data-d="1" aria-label="Increase">+</button></div></div>' +
            '<div class="line-end"><strong>' + money(l.total) + '</strong><button class="rm" data-rm="' + i + '">Remove</button></div></li>'; }).join("") +
          '</ul><aside class="summary"><h2>Order Summary</h2><div class="row"><span>Subtotal</span><span>' + money(total) + '</span></div><div class="row"><span>Delivery</span><span>' + (free ? "Free" : "Confirmed on WhatsApp") + '</span></div><div class="row tot"><span>Total</span><span>' + money(total) + "</span></div>" +
          '<a class="btn dark full" target="_blank" rel="noopener" href="' + waLink(orderMessage(lines)) + '">' + esc(T.whatsappButton) + '</a><p class="fine">' + esc(T.note) + " " + esc(T.deliveryNote) + '</p><a class="btn ghost full" href="shop.html">' + esc(T.continue) + "</a></aside></div>";
      }
      box.addEventListener("click", function (e) {
        var c = getCart(), lines = cartLines(), d = e.target.closest("[data-d]"), r = e.target.closest("[data-rm]");
        // match visible line back to the saved cart entry
        function entry(i) { var l = lines[i]; return c.filter(function (x) { return x.id === l.p.id && x.size === l.size.size; })[0]; }
        if (d) { var en = entry(+d.getAttribute("data-i")); var mx = lines[+d.getAttribute("data-i")].size.stock; en.qty = Math.max(1, Math.min(mx != null ? mx : 99, en.qty + +d.getAttribute("data-d"))); saveCart(c); draw(); }
        if (r) { var en2 = entry(+r.getAttribute("data-rm")); saveCart(c.filter(function (x) { return x !== en2; })); draw(); }
      });
      draw();
    }, 0);
    return out;
  };

  pages.about = function () {
    var A = C.about;
    return pageHead(A.title, A.intro) + '<section class="wrap split section"><div class="split-img reveal">' + img(A.image, A.title, "", true) + '</div><div class="split-text reveal">' +
      A.paragraphs.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + (S.about ? "<p>" + esc(S.about) + "</p>" : "") + '</div></section><section class="section soft"><div class="wrap why">' +
      A.values.map(function (v) { return '<div class="why-item reveal"><h3>' + esc(v.title) + "</h3><p>" + esc(v.text) + "</p></div>"; }).join("") + "</div></section>";
  };

  pages.contact = function () {
    var T = C.contact, k = S.contact;
    var out = pageHead(T.title, T.intro) + '<section class="wrap section contact"><div class="contact-info reveal">' +
      "<h3>Email</h3><p><a href=\"mailto:" + esc(k.email) + '">' + esc(k.email) + "</a></p><h3>Phone</h3><p><a href=\"tel:" + esc(k.phone.replace(/\s/g, "")) + '">' + esc(k.phone) + "</a></p>" + (k.address ? "<h3>Location</h3><p>" + esc(k.address) + "</p>" : "") + (k.hours ? "<h3>Hours</h3><p>" + esc(k.hours) + "</p>" : "") +
      '<h3>Follow</h3><p><a href="' + esc(S.instagramUrl) + '" target="_blank" rel="noopener">Instagram</a> · <a href="' + esc(S.tiktokUrl) + '" target="_blank" rel="noopener">TikTok</a></p></div>' +
      '<form class="contact-form reveal" id="cform"><h3>' + esc(T.formTitle) + '</h3><label>Your name<input name="n" required autocomplete="name"></label><label>Your message<textarea name="m" rows="5" required></textarea></label><button class="btn dark" type="submit">' + esc(T.formButton) + "</button><p class=\"fine\">This opens WhatsApp with your message ready. Press Send there to deliver it.</p></form></section>";
    setTimeout(function () { $("#cform").addEventListener("submit", function (e) { e.preventDefault(); var f = e.target; window.open(waLink("Hello " + S.brandName + "! I'm " + f.n.value + ".\n\n" + f.m.value), "_blank", "noopener"); }); }, 0);
    return out;
  };

  pages.faq = function () {
    return pageHead(C.faq.title) + '<section class="wrap narrow section">' + C.faq.items.map(function (f) { return '<details class="faq reveal"><summary>' + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>"; }).join("") +
      '<div class="center more"><a class="btn ghost" target="_blank" rel="noopener" href="' + waLink("Hello " + S.brandName + "! I have a question.") + '">Ask us on WhatsApp</a></div></section>';
  };

  function policy(key) {
    return function () {
      var d = C.policies[key], extra = "";
      if (key === "delivery") {
        var D = S.delivery; extra = '<div class="reveal"><h2>Delivery details</h2><p>' + esc(D.summary) + "</p><p>Cairo &amp; Giza: " + money(D.cairoFee) + ". Other cities: " + money(D.otherCityFee) + "." + (D.freeOver > 0 ? " Free delivery on orders over " + money(D.freeOver) + "." : "") + "</p><p>" + esc(S.returns) + "</p></div>";
      }
      return pageHead(d.title) + '<section class="wrap narrow section prose">' + d.sections.map(function (s) { return '<div class="reveal"><h2>' + esc(s.h) + "</h2><p>" + esc(s.p) + "</p></div>"; }).join("") + extra + "</section>";
    };
  }
  pages.privacy = policy("privacy"); pages.terms = policy("terms"); pages.delivery = policy("delivery");
  pages.notfound = function () { return '<section class="section wrap center nf"><p class="eyebrow">Error 404</p><h1>This page cannot be found</h1><p>The page you are looking for does not exist or has moved.</p><a class="btn dark" href="index.html">Back to home</a> <a class="btn ghost" href="shop.html">Visit the shop</a></section>'; };

  /* ---------- reveal on scroll (one gentle fade) ---------- */
  var io;
  function reveal() {
    var els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    io = io || new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- start ---------- */
  function start() {
    renderChrome();
    $("#main").innerHTML = (pages[page] || pages.notfound)();
    if (page === "home") document.title = S.brandName + " — " + S.slogan;
    else if (page !== "product") document.title = ({ shop: C.shop.title, about: C.about.title, cart: C.cart.title, contact: C.contact.title, faq: C.faq.title, privacy: "Privacy Policy", terms: "Terms & Conditions", delivery: "Delivery & Returns", notfound: "Page not found" }[page] || "") + " — " + S.brandName;
    updateBadge(); reveal();
    var l = $("#loader"); if (l) { window.addEventListener("load", function () { setTimeout(function () { l.classList.add("done"); }, 350); }); if (document.readyState === "complete") l.classList.add("done"); setTimeout(function () { l.classList.add("done"); }, 2500); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  window.addEventListener("storage", updateBadge);
})();
