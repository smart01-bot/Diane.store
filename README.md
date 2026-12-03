# DC Luxe — Diane.store

Responsive jewellery catalogue built with **Jekyll, Liquid, YAML and vanilla JavaScript** for GitHub Pages. This is an enquiry storefront, not an online checkout.

## Features
- Responsive neutral champagne, ivory and gold design
- Product catalogue generated from `_data/products.yml`
- Category filters, live search and result counts
- Product detail dialog and persistent enquiry bag
- Enquiry form with delivery area and optional notes
- WhatsApp handoff when configured; copy fallback otherwise
- Keyboard-accessible dialogs and Escape-to-close
- Optimized product photography in a 4 × 5 WebP sprite

## Updates
Edit `_data/products.yml` for product names, categories and descriptions. Images are arranged in numbered tiles in `assets/images/products-sprite.webp`. Set the seller's WhatsApp number in `_data/site.yml` using digits only and including the country code (Tanzania: start with `255`). Leave it blank until the correct number is confirmed; the site copies the enquiry instead of opening an unverified chat.

## Jekyll structure
- `_config.yml` — GitHub Pages settings and project `baseurl`
- `_layouts/default.html` — shared page shell and product data bridge
- `_includes/header.html`, `_includes/footer.html` — reusable site chrome
- `_data/site.yml` — brand/contact settings
- `_data/products.yml` — product catalogue
- `index.html` — storefront rendered with Liquid
- `assets/css/style.css`, `assets/js/app.js` — styling and interactions

## Deploy
GitHub **Settings → Pages → Deploy from a branch → main → /(root)**. Site URL: `https://smart01-bot.github.io/Diane.store/`.

## Customer experience updates

- Customer wishlist with add/remove controls; saved locally in the visitor's browser using localStorage. It is device/browser-specific and is not synced between devices.
- Catalogue sorting: featured order, name A–Z, name Z–A, and category.
- Optional per-product fields in `_data/products.yml`, shown only when filled in:
  - `price` — shown as written, e.g. `From TSh 25,000` or `TSh 40,000`. Without it the card shows availability and the popup says "Price on request".
  - `material` and `dimensions` — listed in the product popup (use `dimensions`, not `size`: `size` is a reserved word in Liquid).
  - `availability` — when set, also appears as a badge on the photo (labels containing "Out" are styled as unavailable).
- Product popup: larger photo with tap/click zoom, details, Save, an "Ask about this piece on WhatsApp" link with the piece name filled in, and four related pieces.
- A floating WhatsApp button (hidden while a panel is open) appears when `whatsapp` is set in `_data/site.yml`.
- "Add to bag" is worded as an enquiry list ("Add to enquiry"), since there is no checkout.
- Phones: the filter bar stays pinned under the header, and a "Larger photos" toggle switches to one piece per row (remembered per browser).
- Product photos fade in once loaded; the enquiry button pulses when a piece is added; empty searches suggest categories.
- Photo framing: `tools/frame_sprite.py` rebuilds `assets/images/products-sprite.webp` from `tools/products-sprite-source.webp` so every tile is filled (near-square photos are cropped; wide or tall ones sit whole on a soft blurred backdrop). Re-run it after replacing tiles in the source sprite (`pip install pillow`).
- Product availability copy can be maintained per item in `_data/products.yml` with an optional `availability` field. Example values include `In stock`, `Limited availability`, `Out of stock`, or `Ask for availability`. Only use a status that the seller has verified. If omitted, the storefront displays `Ask for availability`.
- The product data bridge exposes the availability field to the browser. Existing product entries do not claim stock counts or variants.

## Local preview and build check

Install Ruby and Jekyll, then run:

```sh
gem install jekyll
jekyll build --baseurl "/Diane.store"
jekyll serve --baseurl "/Diane.store"
```

A GitHub Actions workflow builds the site for pull requests and pushes to `main`.

## Commerce capabilities and boundaries

The current site remains an enquiry-based catalogue. The wishlist and enquiry bag are browser-local conveniences, not a customer account or order database. Do not collect card details in static pages. A production checkout requires a payment provider integration and a trusted server-side endpoint/webhook; order tracking and verified customer reviews also require persistent backend storage. Product options can be added as structured YAML data once the seller confirms the actual options for each item.
