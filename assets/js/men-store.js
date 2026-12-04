(() => {
  'use strict';
  const STORAGE_KEY = 'diane-enquiry-bag-v2';
  const WHATSAPP_NUMBER = '255766126966';
  const products = Array.isArray(window.DIANE_PRODUCTS) ? window.DIANE_PRODUCTS : [];
  const byId = new Map(products.map(product => [Number(product.id), product]));
  const $ = selector => document.querySelector(selector);
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);

  function readBag() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (!Array.isArray(value)) return [];
      return [...new Set(value.map(Number))].filter(id => byId.has(id));
    } catch (_) {
      return [];
    }
  }

  let bag = readBag();
  const drawer = $('#men-enquiry-drawer');
  const overlay = $('#men-store-overlay');
  const checkout = $('#men-checkout-screen');
  const toast = $('#men-store-toast');
  let previousFocus = null;
  let toastTimer = null;

  const translate = (key, fallback) => {
    const value = window.DCL && window.DCL.t(key);
    return value === undefined ? fallback : value;
  };
  const currentLang = () => window.DCL && window.DCL.lang === 'sw' ? 'sw' : 'en';
  const productCategory = product => translate('cat.' + product.category, product.category);
  const saveBag = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(bag)); } catch (_) {}
  };
  const photoStyle = product => {
    const image = String(product.image || 'assets/images/products-sprite.webp').replace(/['"()\s]/g, '');
    const sprite = image.includes('products-sprite.webp');
    return 'background-image:url("' + image + '");background-position:' +
      (sprite ? (product.position || 'center') : '50% 50%') +
      ';background-size:' + (sprite ? '400% 500%' : 'cover') + ';background-repeat:no-repeat';
  };
  const isSoldOut = product => ['Sold out','Out of stock'].includes(String(product && product.availability || '').trim());
  const availabilityLabel = product => translate('avail.' + (product.availability || 'Ask for availability'), product.availability || 'Ask for availability');
  const activeProductType = () => {
    const selected = document.querySelector('[data-collection-categories] [data-category-tab][aria-selected="true"]');
    const slug = selected ? selected.dataset.categoryTab : 'jewellery';
    return slug === 'clothing' ? 'Clothing' : slug === 'perfumes' ? 'Perfumes' : 'Jewellery';
  };
  let placementFilter = 'all';

  function renderMenProducts() {
    const type = activeProductType();
    const allForType = products.filter(product => product.menPlacement && product.menPlacement !== 'Not included' &&
      (product.productType || 'Jewellery') === type);
    const counts = {
      all: allForType.length,
      men: allForType.filter(product => product.menPlacement === "Men's pick").length,
      unisex: allForType.filter(product => product.menPlacement === 'Unisex').length
    };
    const grids = {
      Jewellery: $('#men-product-grid'),
      Clothing: $('#men-product-grid-clothing'),
      Perfumes: $('#men-product-grid-perfumes')
    };
    Object.keys(grids).forEach(key => {
      const grid = grids[key];
      if (!grid) return;
      const itemsOfKey = products.filter(product => product.menPlacement && product.menPlacement !== 'Not included' &&
        (product.productType || 'Jewellery') === key);
      const items = key === type
        ? itemsOfKey.filter(product => placementFilter === 'all' ||
            (placementFilter === 'men' ? product.menPlacement === "Men's pick" : product.menPlacement === 'Unisex'))
        : itemsOfKey;
      grid.innerHTML = items.map(product => {
        const sold = isSoldOut(product);
        const unisex = product.menPlacement === 'Unisex';
        const photoBadge = product.availability && product.availability !== 'Ask for availability'
          ? '<span class="men-stock-badge' + (sold ? ' is-out' : '') + '">' + escapeHtml(availabilityLabel(product)) + '</span>' : '';
        const price = product.price ? escapeHtml(product.price) : escapeHtml(availabilityLabel(product));
        const action = sold ? availabilityLabel(product) : (currentLang() === 'sw' ? 'ONGEZA KWENYE MAULIZO +' : 'ADD TO ENQUIRY +');
        return '<article class="men-product-card" data-men-product data-edit="' + (unisex ? 'unisex' : 'men') + '">' +
          '<div class="men-product-photo" role="img" aria-label="' + escapeHtml(product.imageAlt || product.name) + '" style="' + photoStyle(product) + '">' + photoBadge + '</div>' +
          '<div class="men-product-info">' +
          '<div class="men-product-label' + (unisex ? ' is-unisex' : '') + '">' + (unisex ? 'UNISEX' : (currentLang() === 'sw' ? 'CHAGUO LA WANAUME' : "MEN'S PICK")) + '</div>' +
          '<p class="men-product-category">' + escapeHtml(productCategory(product)) + '</p>' +
          '<h3>' + escapeHtml(product.name) + '</h3>' +
          '<p class="men-product-description">' + escapeHtml(currentLang() === 'sw' && product.descriptionSw ? product.descriptionSw : product.description || '') + '</p>' +
          '<div class="men-product-bottom"><span>' + price + '</span>' +
          '<button type="button" class="men-add-button" data-men-add="' + product.id + '" data-base-en="ADD TO ENQUIRY +" data-base-sw="ONGEZA KWENYE MAULIZO +"' +
          (sold ? ' disabled data-sold-out="true"' : '') + '>' + escapeHtml(action) + '</button></div></div></article>';
      }).join('');
      const panel = document.querySelector('[data-category-panel="' + key.toLowerCase() + '"]');
      if (key !== 'Jewellery' && panel) {
        panel.classList.toggle('has-products', itemsOfKey.length > 0);
        const empty = panel.querySelector('.category-coming-copy');
        if (empty) empty.hidden = itemsOfKey.length > 0;
        const tabMeta = document.querySelector('[data-category-tab="' + key.toLowerCase() + '"] .collection-category-tab-meta');
        if (tabMeta) tabMeta.textContent = itemsOfKey.length ? '(' + itemsOfKey.length + ')' : 'COMING SOON';
      } else if (key === 'Jewellery') {
        const tabMeta = document.querySelector('#men-category-tab-jewellery .collection-category-tab-meta');
        if (tabMeta) tabMeta.textContent = '(' + itemsOfKey.length + ')';
      }
    });
    document.querySelectorAll('[data-men-filter]').forEach(button => {
      const key = button.dataset.menFilter;
      const labels = currentLang() === 'sw'
        ? { all: 'Bidhaa zote', men: 'Chaguo za wanaume', unisex: 'Unisex' }
        : { all: 'All pieces', men: "Men's picks", unisex: 'Unisex' };
      button.textContent = labels[key] + ' (' + (counts[key] || 0) + ')';
      button.classList.toggle('is-active', key === placementFilter);
      button.setAttribute('aria-pressed', String(key === placementFilter));
    });
    bag = bag.filter(id => byId.has(id) && !isSoldOut(byId.get(id)));
    saveBag();
    syncAddButtons();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2300);
  }

  function syncAddButtons() {
    document.querySelectorAll('[data-men-add]').forEach(button => {
      const id = Number(button.dataset.menAdd);
      const added = bag.includes(id);
      const product = byId.get(id);
      const sold = isSoldOut(product);
      const en = sold ? availabilityLabel(product) : added ? 'ADDED TO ENQUIRY ✓' : button.dataset.baseEn;
      const sw = sold ? availabilityLabel(product) : added ? 'IMESHAONGEZWA ✓' : button.dataset.baseSw;
      button.textContent = currentLang() === 'sw' ? sw : en;
      button.disabled = sold || added;
      button.setAttribute('aria-label', (added ? 'Already added: ' : 'Add to enquiry: ') + (byId.get(id)?.name || 'product'));
    });
  }

  function renderBag() {
    const items = bag.map(id => byId.get(id)).filter(Boolean);
    $('#men-bag-count').textContent = String(items.length);
    $('#men-drawer-count').textContent = '(' + items.length + ')';
    $('#men-proceed-checkout').disabled = items.length === 0;
    if (!items.length) {
      $('#men-bag-items').innerHTML = '<p class="men-bag-empty">' +
        escapeHtml(currentLang() === 'sw' ? 'Bado hujaongeza bidhaa. Chagua unazopenda ili kuanza.' : "You haven't added anything yet. Choose the pieces you'd like to ask about.") +
        '</p>';
    } else {
      $('#men-bag-items').innerHTML = items.map(product => (
        '<div class="men-bag-row">' +
          '<div class="men-bag-thumb" style="' + photoStyle(product) + '" role="img" aria-label="' + escapeHtml(product.name) + '"></div>' +
          '<div class="men-bag-copy"><strong>' + escapeHtml(product.name) + '</strong><small>' + escapeHtml(productCategory(product)) + '</small></div>' +
          '<button class="men-remove-item" type="button" data-men-remove="' + product.id + '" aria-label="' + escapeHtml('Remove ' + product.name) + '">' +
            (currentLang() === 'sw' ? 'ONDOA' : 'REMOVE') +
          '</button>' +
        '</div>'
      )).join('');
    }
    syncAddButtons();
    renderCheckoutSummary();
  }

  function renderCheckoutSummary() {
    const items = bag.map(id => byId.get(id)).filter(Boolean);
    $('#men-checkout-count').textContent = String(items.length);
    $('#men-checkout-summary-items').textContent = items.map(product => product.name).join(' · ');
  }

  function openDrawer() {
    if (!drawer || checkout.hidden === false) return;
    previousFocus = document.activeElement;
    renderBag();
    overlay.hidden = false;
    drawer.inert = false;
    drawer.setAttribute('aria-hidden','false');
    requestAnimationFrame(() => {
      overlay.classList.add('is-open');
      drawer.classList.add('is-open');
      $('#men-bag-close').focus();
    });
  }

  function closeDrawer(restoreFocus) {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden','true');
    drawer.inert = true;
    overlay.classList.remove('is-open');
    window.setTimeout(() => { if (drawer.classList.contains('is-open')) return; overlay.hidden = true; }, 260);
    if (restoreFocus && previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
  }

  function openCheckout() {
    if (!bag.length) return;
    closeDrawer(false);
    renderCheckoutSummary();
    checkout.hidden = false;
    $('#men-customer-name').focus({preventScroll:true});
    window.scrollTo(0,0);
  }

  function closeCheckoutToBag() {
    checkout.hidden = true;
    openDrawer();
  }

  function addProduct(id) {
    if (!byId.has(id) || bag.includes(id)) return;
    if (isSoldOut(byId.get(id))) { showToast(availabilityLabel(byId.get(id))); return; }
    bag.push(id);
    saveBag();
    renderBag();
    showToast((currentLang() === 'sw' ? 'Imeongezwa kwenye maulizo: ' : 'Added to your enquiry: ') + byId.get(id).name);
  }

  function removeProduct(id) {
    bag = bag.filter(item => item !== id);
    saveBag();
    renderBag();
  }

  function sendToWhatsApp(event) {
    event.preventDefault();
    const form = $('#men-checkout-form');
    if (!form.reportValidity() || !bag.length) return;
    const name = $('#men-customer-name').value.trim();
    const area = $('#men-customer-area').value.trim();
    const notes = $('#men-customer-notes').value.trim();
    const items = bag.map(id => byId.get(id)).filter(Boolean)
      .map(product => '• ' + product.name + ' (' + productCategory(product) + ')').join('\n');
    const intro = translate('wa.list.intro', 'Hello DC Luxe, I would like to enquire about these pieces:');
    const nameLabel = translate('wa.name', 'Name');
    const areaLabel = translate('wa.area', 'Delivery area');
    const notesLabel = translate('wa.notes', 'Notes');
    const close = translate('wa.close', 'Please share the prices, availability and delivery details. Thank you.');
    const message = intro + '\n\n' + items + '\n\n' + nameLabel + ': ' + name +
      '\n' + areaLabel + ': ' + area + (notes ? '\n' + notesLabel + ': ' + notes : '') + '\n\n' + close;
    const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
    const popup = window.open(url, '_blank');
    if (popup) {
      popup.opener = null;
      $('#men-checkout-status').textContent = currentLang() === 'sw'
        ? 'WhatsApp imefunguliwa. Kagua ujumbe wako kisha bonyeza Tuma.'
        : 'WhatsApp opened. Review your enquiry and tap Send to complete it.';
    } else {
      window.location.href = url;
    }
  }

  $('#men-bag-open').addEventListener('click', openDrawer);
  $('#men-bag-close').addEventListener('click', () => closeDrawer(true));
  $('#men-continue-shopping').addEventListener('click', () => closeDrawer(true));
  $('#men-proceed-checkout').addEventListener('click', openCheckout);
  $('#men-checkout-back').addEventListener('click', closeCheckoutToBag);
  $('#men-checkout-form').addEventListener('submit', sendToWhatsApp);
  $('#men-bag-items').addEventListener('click', event => {
    const button = event.target.closest('[data-men-remove]');
    if (button) removeProduct(Number(button.dataset.menRemove));
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-men-add]');
    if (button) addProduct(Number(button.dataset.menAdd));
  });
  document.querySelectorAll('[data-men-filter]').forEach(button => button.addEventListener('click', () => {
    placementFilter = button.dataset.menFilter;
    renderMenProducts();
  }));
  document.addEventListener('diane:category-change', () => renderMenProducts());
  overlay.addEventListener('click', () => closeDrawer(true));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (!checkout.hidden) checkout.hidden = true;
      if (drawer.classList.contains('is-open')) closeDrawer(true);
    }
  });
  document.addEventListener('dcl:language', () => {
    renderBag();
    renderMenProducts();
    if (!checkout.hidden) $('#men-checkout-summary-items').textContent =
      bag.map(id => byId.get(id)?.name).filter(Boolean).join(' · ');
  });
  window.addEventListener('storage', event => {
    if (event.key === STORAGE_KEY) { bag = readBag(); renderBag(); }
  });
  renderMenProducts();
  renderBag();
})();