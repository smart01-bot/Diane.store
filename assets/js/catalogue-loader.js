(() => {
  'use strict';
  const loaderScript = document.currentScript;
  const catalogueUrl = new URL('../data/products.json?v=20261204-cms-2', loaderScript.src);

  function showLoadError(message) {
    const target = document.querySelector('[data-product-grid], #men-product-grid');
    if (target) target.innerHTML = '<p class="catalogue-load-error" role="alert">' + message + '</p>';
  }

  function loadScript(file) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL(file + '?v=20261204-cms-2', loaderScript.src).href;
      script.onload = resolve;
      script.onerror = () => reject(new Error('Could not load ' + file));
      document.body.appendChild(script);
    });
  }

  fetch(catalogueUrl.href, { cache: 'no-cache' })
    .then(response => {
      if (!response.ok) throw new Error('Catalogue request failed (' + response.status + ')');
      return response.json();
    })
    .then(data => {
      if (!data || !Array.isArray(data.products)) throw new Error('The product library has an unexpected format.');
      window.DIANE_PRODUCTS = data.products;
      const storefrontScript = document.body.dataset.storefront === 'men' ? 'men-store.js' : 'app.js';
      return loadScript(storefrontScript);
    })
    .catch(error => {
      console.error('[DC Luxe] Catalogue could not be loaded:', error);
      showLoadError('The product catalogue could not be loaded. Please refresh the page or contact the store.');
    });
})();