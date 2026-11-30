# Diane Store

Responsive jewellery catalogue built with **Jekyll, Liquid, YAML and vanilla JavaScript** for GitHub Pages. This is an enquiry storefront, not an online checkout.

## Features
- Responsive blush, cream and sage design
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
