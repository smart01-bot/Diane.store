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
    return 'background-image:url("' + image + '");background-position:' + (product.position || 'center');
  };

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
      const en = added ? 'ADDED TO ENQUIRY ✓' : button.dataset.baseEn;
      const sw = added ? 'IMESHAONGEZWA ✓' : button.dataset.baseSw;
      button.textContent = currentLang() === 'sw' ? sw : en;
      button.disabled = added;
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
  document.querySelectorAll('[data-men-add]').forEach(button => {
    button.addEventListener('click', () => addProduct(Number(button.dataset.menAdd)));
  });
  overlay.addEventListener('click', () => closeDrawer(true));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (!checkout.hidden) checkout.hidden = true;
      if (drawer.classList.contains('is-open')) closeDrawer(true);
    }
  });
  document.addEventListener('dcl:language', () => {
    renderBag();
    if (!checkout.hidden) $('#men-checkout-summary-items').textContent =
      bag.map(id => byId.get(id)?.name).filter(Boolean).join(' · ');
  });
  window.addEventListener('storage', event => {
    if (event.key === STORAGE_KEY) { bag = readBag(); renderBag(); }
  });
  renderBag();
})();