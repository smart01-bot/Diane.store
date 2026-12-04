# DC Luxe — Diane.store

Responsive jewellery storefront built with **plain HTML, CSS and vanilla JavaScript**. The homepage asks visitors to choose a collection, the existing 19-piece catalogue is shared by both collections, and `men.html` presents a first men's and unisex edit. There is no build step; the files are served as-is.

## Features
- Responsive neutral champagne, ivory and gold design
- Shared product catalogue in `assets/js/products.js`, used by both collections
- English / Swahili switch (`assets/js/i18n.js`)
- Category filters, live search and result counts
- Product detail dialog and persistent enquiry bag
- Enquiry form with delivery area and optional notes
- WhatsApp handoff when configured; copy fallback otherwise
- Keyboard-accessible dialogs and Escape-to-close
- Optimized product photography in a 4 × 5 WebP sprite

## Collections

- `index.html` is the collection-selection page. Visitors choose Women or Men before opening a catalogue.
- `women.html` contains the existing jewellery catalogue and all current product data.
- `men.html` is the men's collection page. It reuses three men's-leaning products and three unisex products from the shared catalogue, with a shared enquiry bag and checkout step.
- The collection choice is a shopping preference; the page does not ask for or store a visitor's gender.
- The men's page features Black Chain Bracelet, Silver Mesh Bracelet and Striped Band Bracelet as men's picks; Silver Link Bracelet, Silver Bar Necklace and Gold Link Bracelet as unisex styles. This is a merchandising grouping, not a claim about product sizing or exclusive design.
- The men's enquiry bag shares `diane-enquiry-bag-v2` with the women's catalogue. WhatsApp is opened only from the men's checkout form, after a customer reviews their selection and supplies delivery details.

## Product categories

Both the women's and men's profiles use the same category framework:

- **Jewellery** — available now. The women's profile shows the existing 19-piece jewellery catalogue; the men's profile shows its current 6-piece men's and unisex selection.
- **Clothing** — prepared as a coming-soon category on both profiles.
- **Perfumes** — prepared as a coming-soon category on both profiles.

Category navigation is shared through `assets/js/collection-categories.js`. When new stock arrives, add products to the shared catalogue and the relevant collection page's product panel. The category navigation and coming-soon layout are already in place. Future category panels currently make no claims about products, prices, sizes or stock that have not been supplied.

## Editing products

Each product lives in **two places in `women.html`**, and both must match:

1. **The card** — an `<article class="product-card" ... data-product-id="N">` block inside the shop grid. It holds the name, category, photo position and the words people can search for (`data-search`).
2. **The data entry** — an object with the same `"id": N` in the shared `window.DIANE_PRODUCTS = [...]` list in `assets/js/products.js`. The popup, enquiry bag, wishlist and WhatsApp messages read from here, including `descriptionSw` for the Swahili description.

To add a product, copy an existing card and its data entry, give both the next `id`, and change the text. Optional fields in the data entry (leave as `""` when unknown):
- `price` — shown as written, e.g. `From TSh 25,000`. Empty shows "Price on request".
- `material`, `dimensions` — listed in the popup.
- `availability` with `"availabilitySet": true` — also shown as a badge on the photo. Only use a status the seller has confirmed (`In stock`, `Limited availability`, `Out of stock`, `Ask for availability`).

Price and stock also show on the card, so set them there too:
- Price: inside the card, change `<span class="price-label"><span data-i18n="avail.Ask for availability">Ask for availability</span></span>` to `<span class="price-label has-price">TSh 40,000</span>`.
- Stock badge: put `<span class="stock-badge" data-i18n="avail.In stock">In stock</span>` first inside the card's `product-photo` button. For out of stock use `class="stock-badge is-out"` and `avail.Out of stock`.

Photos are tiles in the 4 × 5 sprite `assets/images/products-sprite.webp`; `position` / `background-position` picks the tile (columns 0%, 33.333%, 66.667%, 100%; rows 0%, 25%, 50%, 75%, 100%).

The seller's WhatsApp number is the `data-whatsapp` attribute on `<body>`: digits only with the country code (Tanzania starts with `255`). Leave it empty to make the site copy the enquiry instead of opening WhatsApp.

Interface text for both languages is in `assets/js/i18n.js`. Elements with `data-sw="..."` carry their own Swahili text.

## File structure
- `index.html` — the collection selection page
- `women.html` — the existing storefront, product cards and product data
- `men.html` — the men's and unisex product edit with enquiry checkout
- `assets/css/collection-pages.css` — the collection selector and coming-soon page styles
- `assets/css/style.css` — styling
- `assets/js/products.js` — the single shared 19-product catalogue
- `assets/js/i18n.js` — English / Swahili text and the language switch
- `assets/js/men-store.js` — men's enquiry bag, shared storage and checkout handoff
- `assets/js/collection-categories.js` — accessible category tabs and panel switching shared by both profiles
- `assets/js/app.js` — filters, search, popup, wishlist, enquiry bag, WhatsApp
- `tools/` — photo framing script and source sprite (not used by the page)

After changing CSS or JS, bump the relevant `?v=` number on its `<link>` / `<script>` tag in both collection pages.

## Deploy
GitHub **Settings → Pages → Deploy from a branch → main → /(root)**. Site URL: `https://smart01-bot.github.io/Diane.store/`.

## Customer experience updates

- Customer wishlist with add/remove controls; saved locally in the visitor's browser using localStorage. It is device/browser-specific and is not synced between devices.
- Catalogue sorting: featured order, name A–Z, name Z–A, and category.
- Optional per-product fields (see Editing products), shown only when filled in:
  - `price` — shown as written, e.g. `From TSh 25,000` or `TSh 40,000`. Without it the card shows availability and the popup says "Price on request".
  - `material` and `dimensions` — listed in the product popup.
  - `availability` — when set, also appears as a badge on the photo (labels containing "Out" are styled as unavailable).
- Product popup: larger photo with tap/click zoom, details, Save, an "Ask about this piece on WhatsApp" link with the piece name filled in, and four related pieces.
- A floating WhatsApp button (hidden while a panel is open) appears when `data-whatsapp` is set on `<body>`.
- "Add to bag" is worded as an enquiry list ("Add to enquiry"), since there is no checkout.
- Phones: the filter bar stays pinned under the header, and a "Larger photos" toggle switches to one piece per row (remembered per browser).
- Product photos fade in once loaded; the enquiry button pulses when a piece is added; empty searches suggest categories.
- Photo framing: `tools/frame_sprite.py` rebuilds `assets/images/products-sprite.webp` from `tools/products-sprite-source.webp` so every tile is filled (near-square photos are cropped; wide or tall ones sit whole on a soft blurred backdrop). Re-run it after replacing tiles in the source sprite (`pip install pillow`).
- Existing product entries do not claim stock counts or variants; without a confirmed status the storefront shows `Ask for availability`.

## Local preview

No install needed. Serve the folder's parent so the `/Diane.store/` path matches GitHub Pages, for example:

```sh
python -m http.server 8000
```

then open `http://localhost:8000/Diane.store/`. Opening `index.html` directly also works, since all paths are relative.

## Commerce capabilities and boundaries

The current site remains an enquiry-based catalogue with a customer enquiry checkout, not an online payment checkout. The wishlist and enquiry bag are browser-local conveniences, not a customer account or order database. Do not collect card details in static pages. A production checkout requires a payment provider integration and a trusted server-side endpoint/webhook; order tracking and verified customer reviews also require persistent backend storage. Product options can be added to the product data once the seller confirms the actual options for each item.
