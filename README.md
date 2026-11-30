# Diane Store

A responsive jewellery catalogue for GitHub Pages. The site is a storefront and enquiry handoff, not an online checkout.

## Included
- Responsive editorial-style homepage and product catalogue
- 19 products with category filters and search
- Product detail modal and enquiry bag
- WhatsApp enquiry handoff (no payment processing)
- Prices intentionally shown as **Price on request** until confirmed

## Configure the seller contact
Open `assets/js/app.js` and set `WHATSAPP_NUMBER` to the seller's international phone number using digits only, e.g. `2557XXXXXXXX`. The customer can then send selected products directly to the seller in WhatsApp.

## Product updates
Product names, categories and descriptions are in the `products` array in `assets/js/app.js`. Replace the temporary "Price on request" labels when confirmed prices are available.

## Images
The supplied product photos are combined into a lightweight image sprite at `assets/images/products-sprite.webp`; the catalogue positions each product within the sprite.

## Deploy
In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`. The site will publish at the repository's GitHub Pages URL.
