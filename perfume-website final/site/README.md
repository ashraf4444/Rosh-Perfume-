# Your Perfume Website — Beginner Guide

A white-luxury perfume shop that takes orders on **WhatsApp**. No monthly fees, no database, no coding needed to edit it.

## What is inside

```
index.html, shop.html, product.html, cart.html, about.html, contact.html,
faq.html, privacy.html, terms.html, delivery-returns.html, 404.html   <- pages (don't edit)
css/style.css      <- the design (don't edit)
js/app.js          <- the engine (don't edit)
js/settings.js     <- YOUR brand settings: name, slogan, WhatsApp, colors, links
js/products.js     <- YOUR perfumes: names, prices, sizes, notes, photos
js/content.js      <- YOUR website text: headings, story, FAQ, policies
images/            <- YOUR pictures
```
**Golden rule:** only change text *between the quotation marks* "like this". Never delete a comma or a quote. If something breaks, undo your last change.

Use a free editor such as **Notepad++** (Windows) or **VS Code** (https://code.visualstudio.com). Avoid Word.

## 1 & 2. Open and preview on your computer
Unzip the folder. Double-click **index.html** — it opens in your browser. Edit a file, save, press refresh (F5). Everything works from the folder; no server needed.

## 3. Change a perfume name
Open `js/products.js`, find the perfume, change `name: "Obsessed"`. Do **not** change `id` after your shop is live (it is used in links).

## 4. Change prices
In `products.js`: `price: 1800` is the normal price. `salePrice: 1500` shows a discount (the old price is crossed out). Use `salePrice: 0` for no sale. Each size can have its own price:
`sizes: [ { size: "30 ml", price: 750, stock: 5 }, { size: "50 ml", price: 900, salePrice: 800, stock: 5 } ]`. `stock` is how many bottles you have: when you sell some, lower the number. At `0` that size is greyed out and when all sizes are 0 the perfume shows "Sold out". At 1–3 customers see "Only N left". Write numbers without commas.

## 5. Add a new perfume
1. In `products.js` copy one whole block from `{` to its closing `},`.
2. Paste it right after that block (before the final `];`).
3. Change `id` (unique, lowercase, dashes), the name, prices, notes, etc.
4. Put your photo in `images/products/` (see below). Save and refresh.

## 6. Remove (or hide) a perfume
Delete its whole block `{ ... },`. To keep it but show "Sold out", set `available: false`.
Badges: `featured`, `bestSeller`, `newArrival` accept `true` or `false`.

## 7. Replace pictures (no code!)
The site looks for your picture by name, trying `.jpg`, then `.png`, `.webp`, then the placeholder `.svg`.
**Example:** the Obsessed perfume uses `images/products/obsessed`. Put your photo named exactly **`obsessed.jpg`** in `images/products/` — it replaces the placeholder automatically. The other photos of that perfume are `obsessed-2.jpg` and `obsessed-3.jpg`.
Same for every image:

| Image | Put your file here (keep the name) |
|---|---|
| Product main photo | `images/products/<product-name>.jpg` |
| Extra product photos | `images/products/<product-name>-2.jpg`, `-3.jpg` |
| Homepage hero | `images/hero/hero.jpg` (wide, about 2000×1100) |
| Collection banners | `images/collections/women.jpg`, `men.jpg`, `unisex.jpg` |
| Brand story picture | `images/brand/story.jpg` |
| Instagram grid | `images/brand/insta-1.jpg` … `insta-6.jpg` |

Tips: product photos on a plain white or beige background look best (4:5 portrait, around 1000×1250). Keep each file under ~300 KB (use https://squoosh.app). The layout adapts automatically to your picture. File names are lowercase, no spaces, and **.jpg** (not .jpeg). A new perfume's photo name is whatever you wrote in its `image:` line.

## 8. Change the logo
Put `logo.png` (transparent background, about 600×150) in `images/logo/`. The site uses it automatically. Browser-tab icon: replace `images/logo/favicon.svg`.

## 9. Change the slogan
`js/settings.js` → `slogan: "..."`.

## 10. Edit homepage text
`js/content.js` → `hero` (main heading and buttons), `sections`, `story`, `why`, `testimonials`, etc. About text is in `about`, FAQ in `faq`, policies in `policies`, footer in `footer`.
**Reviews:** the three reviews are real customer comments you provided. To add one, copy a `{ name: "...", text: "..." },` line in `testimonials`.

## 11. Change the WhatsApp number
`js/settings.js` → `whatsappNumber: "201012345678"` — country code + number, digits only (Egypt: drop the first 0, add 20). **Test it** after changing: add a perfume to the cart and press the WhatsApp button.

## 12. Instagram & TikTok links
`js/settings.js` → `instagramUrl` and `tiktokUrl`.

## 13. Change colors
`js/settings.js` → `colors: { ... }` using hex codes (find them at https://htmlcolorcodes.com).

## 14. Upload to GitHub
1. Create a free account at https://github.com and click **New repository**. Name it e.g. `my-perfume-site`, choose Public, create.
2. Click **uploading an existing file**, drag in **everything inside** the unzipped folder (the files and folders, not the outer folder itself), and press **Commit changes**.

## 15. Free hosting with Cloudflare Pages
1. Make a free account at https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Choose your repository. Framework preset: **None**. Build command: *leave empty*. Output directory: `/` (or leave empty). Press **Save and Deploy**.
3. After a minute you get a free address like `yourproject.pages.dev`. (GitHub Pages and Netlify also work the same way.)

## 16. Update the site later
Edit files on GitHub (open a file → pencil icon → **Commit changes**), or upload new files (**Add file → Upload files**; same name replaces the old one). Cloudflare republishes in about a minute. If you don't see changes, hard-refresh (Ctrl+Shift+R).

## 17. Connect your own domain
Buy a domain (≈ 10 USD/year, the only cost). In Cloudflare Pages → your project → **Custom domains** → **Set up a domain** and follow the steps. Then put your address in `settings.js` → `siteUrl`.

## 18. Troubleshooting
| Problem | Fix |
|---|---|
| Blank page / nothing shows | A comma or quote was deleted in a `.js` file. Undo your last edit. Press F12 → Console to see which file and line. |
| My photo doesn't show | Check name and folder: lowercase, `.jpg`, same name as in `products.js`. Hard-refresh (Ctrl+Shift+R). |
| Prices look wrong | Use plain numbers (`1800`), no commas or "EGP". |
| New perfume missing | The block needs a comma after `}` and a **unique** `id`. |
| WhatsApp opens wrong number | Digits only, with country code. |
| Cart seems stuck | Cart is saved in the browser; remove items on the cart page. |
| Changes not live online | Wait ~1 minute, then hard-refresh. Check the file was committed on GitHub. |

## How ordering works (for your records)
Customers fill the cart, press **Complete Your Order on WhatsApp**, and WhatsApp opens with the order written out and addressed to your number. **They must press Send** — nothing is submitted by the website itself, and the site never claims an order is placed. You then confirm address, delivery fee and payment on WhatsApp.

## Notes
- Placeholder bottle pictures must be replaced with your photos (names: obsessed, intense, zahab, wild-blue, first-love, vanilla-kiss in `images/products/`). The legal pages are **templates** — have them checked for your business.
- Fonts (Cormorant Garamond and Jost) load free from Google Fonts; without internet the site uses elegant fallback fonts.
- Future upgrade: product data is all in `products.js`, so it can later feed a real checkout/payment system.
