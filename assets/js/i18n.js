/* English / Swahili switch for DC Luxe.
   - Elements with data-i18n="key" get their content from the dictionary below.
   - data-i18n-attr="placeholder:key;aria-label:key" translates attributes.
   - Elements with data-sw="…" (filled from _data/*.yml) swap to that text in Swahili.
   app.js listens for the "dcl:language" event to re-render its dynamic text. */
(() => {
  'use strict';
  const dict = {
    en: {
      'skip': 'Skip to content',
      'announce': 'A little something special, for every day',
      'nav.shop': 'Shop all', 'nav.story': 'Our story', 'nav.contact': 'Contact',
      'nav.label': 'Main navigation', 'nav.mobile': 'Mobile navigation',
      'hdr.search': 'Search products', 'hdr.saved': 'Saved', 'hdr.saved.open': 'Open saved pieces',
      'hdr.enquiry': 'Enquiry', 'hdr.enquiry.open': 'Open your enquiry',
      'menu.open': 'Open menu', 'menu.close': 'Close menu',
      'lang.button': 'EN / SW', 'lang.label': 'Badili lugha kwenda Kiswahili',
      'hero.eyebrow': 'THE DC LUXE EDIT · EVERYDAY TREASURES',
      'hero.title': 'Jewellery that<br><em>feels like you.</em>',
      'hero.cta': 'Explore the collection',
      'hero.foot1': '01 / THE COLLECTION', 'hero.foot2': 'THOUGHTFULLY SELECTED',
      'hero.image': 'Soft champagne satin texture',
      'stamp.label': 'Made to shine your way', 'stamp.1': 'made to', 'stamp.2': 'shine', 'stamp.3': 'your way',
      'hero.caption': 'THE ART OF THE LITTLE THINGS',
      'intro.label': 'DC Luxe collection message', 'intro.text': 'Pieces to keep close. Styles to make your own.',
      'shop.eyebrow': 'THE COLLECTION', 'shop.title': 'Find your <em>favourite.</em>',
      'shop.note': 'Browse the edit, save the pieces you love, and send your enquiry straight to the seller.',
      'filters.label': 'Filter products', 'filter.all': 'All pieces',
      'cat.Rings': 'Rings', 'cat.Bracelets': 'Bracelets', 'cat.Necklaces': 'Necklaces', 'cat.Earrings': 'Earrings',
      'search.placeholder': 'Search the collection…',
      'sort.label': 'Sort by', 'sort.featured': 'Featured', 'sort.name': 'Name: A–Z', 'sort.reverse': 'Name: Z–A', 'sort.category': 'Category',
      'grid.larger': 'Larger photos', 'grid.smaller': 'Smaller photos',
      'grid.one': 'Show one piece per row', 'grid.two': 'Show two pieces per row',
      'results.note': 'PRICES CONFIRMED ON ENQUIRY',
      'count.one': '{n} piece', 'count.many': '{n} pieces',
      'card.view': 'VIEW PIECE ↗', 'card.add': 'Add to enquiry +',
      'card.view.label': 'View {name}', 'card.save.label': 'Save {name}', 'card.add.label': 'Add {name} to your enquiry',
      'avail.Ask for availability': 'Ask for availability', 'avail.In stock': 'In stock',
      'avail.Out of stock': 'Out of stock', 'avail.Sold out': 'Sold out', 'avail.Limited availability': 'Limited availability',
      'price.request': 'Price on request',
      'empty.title': 'Nothing matches that just yet.', 'empty.text': 'Try a different word, or browse a category:', 'empty.all': 'Show everything',
      'story.image': 'Champagne satin texture', 'story.eyebrow': 'THE DC LUXE STORY',
      'story.title': 'It’s the little<br><em>things that stay.</em>',
      'story.text': 'Jewellery is more than something you wear. It can hold a memory, mark a moment, or simply make an ordinary day feel like yours. Explore the collection and find a piece that speaks to you.',
      'story.link': 'Discover the edit',
      'contact.eyebrow': 'LET’S FIND YOUR PIECE', 'contact.title': 'Something caught<br><em>your eye?</em>',
      'contact.text': 'Send an enquiry about a piece or a selection of favourites. The seller will help with availability, pricing and delivery details.',
      'contact.button': 'Contact the seller', 'contact.call': 'Or chat on WhatsApp',
      'bag.eyebrow': 'YOUR SELECTION', 'bag.title': 'Your enquiry', 'bag.close': 'Close enquiry',
      'bag.empty': 'Nothing here yet. Add the pieces you’d like to ask about.', 'bag.remove': 'Remove', 'bag.remove.label': 'Remove {name}',
      'form.name': 'Your name *', 'form.name.placeholder': 'e.g. Amina',
      'form.area': 'Delivery area *', 'form.area.placeholder': 'City or area',
      'form.notes': 'Notes (optional)', 'form.notes.placeholder': 'Colour, size, occasion…',
      'form.confirm': 'Prices and availability will be confirmed by the seller.', 'form.send': 'Send enquiry',
      'wish.eyebrow': 'YOUR FAVOURITES', 'wish.title': 'Saved pieces', 'wish.close': 'Close wishlist',
      'wish.empty': 'Your saved pieces will be waiting here.', 'wish.foot': 'Your wishlist is saved in this browser on this device.',
      'wish.add': 'Add to enquiry',
      'modal.close': 'Close product details', 'modal.zoom': 'Zoom photo', 'modal.unzoom': 'Zoom out',
      'modal.zoom.hint': 'Tap to zoom', 'modal.unzoom.hint': 'Tap to zoom out',
      'spec.material': 'Material', 'spec.size': 'Size', 'spec.availability': 'Availability',
      'modal.add': 'Add to enquiry', 'modal.save': 'Save', 'modal.saved': 'Saved',
      'modal.whatsapp': 'Ask about this piece on WhatsApp', 'modal.related': 'You may also like',
      'toast.added': '{name} added to your enquiry.', 'toast.already': 'That piece is already in your enquiry.',
      'toast.removed': 'Piece removed from your enquiry.',
      'toast.wish.added': '{name} saved to your wishlist.', 'toast.wish.removed': '{name} removed from your wishlist.',
      'toast.copied': 'Enquiry copied. Paste it into WhatsApp to send.', 'toast.nowa': 'WhatsApp is not configured yet.',
      'status.opened': 'WhatsApp opened with your enquiry. Review the message and tap Send to complete it.',
      'status.copied': 'Your enquiry was copied. Paste it into a WhatsApp chat with the seller.',
      'status.nocopy': 'Copy is unavailable. Please contact the seller directly.',
      'wa.float': 'Chat on WhatsApp', 'wa.float.label': 'Chat with DC Luxe on WhatsApp (opens in a new tab)',
      'wa.general': 'Hello, I would like to ask about your jewellery.',
      'wa.piece': 'Hello Diane, I’d like to ask about the {name} ({category}). Is it available, and what is the price?',
      'wa.list.intro': 'Hello Diane, I’d like to enquire about these pieces:', 'wa.list.none': 'Hello Diane, I’d like to ask about your jewellery.',
      'wa.name': 'Name', 'wa.area': 'Delivery area', 'wa.notes': 'Notes',
      'wa.close': 'Please share the prices, availability and delivery details. Thank you.',
      'footer.top': 'Back to collection ↑'
    },
    sw: {
      'skip': 'Ruka hadi maudhui',
      'announce': 'Kitu kidogo maalum, kwa kila siku',
      'nav.shop': 'Bidhaa zote', 'nav.story': 'Hadithi yetu', 'nav.contact': 'Wasiliana',
      'nav.label': 'Urambazaji mkuu', 'nav.mobile': 'Urambazaji wa simu',
      'hdr.search': 'Tafuta bidhaa', 'hdr.saved': 'Vipendwa', 'hdr.saved.open': 'Fungua vipendwa',
      'hdr.enquiry': 'Maulizo', 'hdr.enquiry.open': 'Fungua maulizo yako',
      'menu.open': 'Fungua menyu', 'menu.close': 'Funga menyu',
      'lang.button': 'SW / EN', 'lang.label': 'Switch language to English',
      'hero.eyebrow': 'MKUSANYIKO WA DC LUXE · HAZINA ZA KILA SIKU',
      'hero.title': 'Vito vinavyoendana<br><em>na wewe.</em>',
      'hero.cta': 'Tazama mkusanyiko',
      'hero.foot1': '01 / MKUSANYIKO', 'hero.foot2': 'VIMECHAGULIWA KWA UMAKINI',
      'hero.image': 'Kitambaa laini cha satini chenye rangi ya shampeni',
      'stamp.label': 'Vimeundwa kung’aa kwa mtindo wako', 'stamp.1': 'vimeundwa', 'stamp.2': 'kung’aa', 'stamp.3': 'kwa mtindo wako',
      'hero.caption': 'SANAA YA VITU VIDOGO',
      'intro.label': 'Ujumbe wa mkusanyiko wa DC Luxe', 'intro.text': 'Vito vya kuwa navyo karibu. Mitindo ya kuifanya kuwa yako.',
      'shop.eyebrow': 'MKUSANYIKO', 'shop.title': 'Chagua <em>unachokipenda.</em>',
      'shop.note': 'Pitia mkusanyiko, hifadhi vito unavyovipenda, kisha tuma ulizo lako moja kwa moja kwa muuzaji.',
      'filters.label': 'Chuja bidhaa', 'filter.all': 'Vyote',
      'cat.Rings': 'Pete', 'cat.Bracelets': 'Bangili', 'cat.Necklaces': 'Mikufu', 'cat.Earrings': 'Hereni',
      'search.placeholder': 'Tafuta kwenye mkusanyiko…',
      'sort.label': 'Panga kwa', 'sort.featured': 'Vilivyoangaziwa', 'sort.name': 'Jina: A–Z', 'sort.reverse': 'Jina: Z–A', 'sort.category': 'Aina',
      'grid.larger': 'Picha kubwa', 'grid.smaller': 'Picha ndogo',
      'grid.one': 'Onyesha kipande kimoja kwa kila mstari', 'grid.two': 'Onyesha vipande viwili kwa kila mstari',
      'results.note': 'BEI HUTHIBITISHWA UKIULIZA',
      'count.one': 'Kipande {n}', 'count.many': 'Vipande {n}',
      'card.view': 'TAZAMA ↗', 'card.add': 'Ongeza kwenye maulizo +',
      'card.view.label': 'Tazama {name}', 'card.save.label': 'Hifadhi {name}', 'card.add.label': 'Ongeza {name} kwenye maulizo yako',
      'avail.Ask for availability': 'Uliza upatikanaji', 'avail.In stock': 'Kinapatikana',
      'avail.Out of stock': 'Kimeisha', 'avail.Sold out': 'Kimeisha', 'avail.Limited availability': 'Vimebaki vichache',
      'price.request': 'Bei kwa ombi',
      'empty.title': 'Hakuna kinacholingana kwa sasa.', 'empty.text': 'Jaribu neno jingine, au chagua aina:', 'empty.all': 'Onyesha vyote',
      'story.image': 'Kitambaa cha satini chenye rangi ya shampeni', 'story.eyebrow': 'HADITHI YA DC LUXE',
      'story.title': 'Ni vitu vidogo<br><em>vinavyodumu.</em>',
      'story.text': 'Vito ni zaidi ya kitu unachovaa. Vinaweza kubeba kumbukumbu, kuadhimisha tukio, au kuifanya siku ya kawaida ijisikie kuwa yako. Pitia mkusanyiko na upate kipande kinachokugusa.',
      'story.link': 'Gundua mkusanyiko',
      'contact.eyebrow': 'TUKUSAIDIE KUPATA KIPANDE CHAKO', 'contact.title': 'Kuna kilichokuvutia<br><em>macho?</em>',
      'contact.text': 'Tuma ulizo kuhusu kipande kimoja au vipendwa vyako. Muuzaji atakusaidia kuhusu upatikanaji, bei na usafirishaji.',
      'contact.button': 'Wasiliana na muuzaji', 'contact.call': 'Au tuandikie WhatsApp',
      'bag.eyebrow': 'ULIVYOCHAGUA', 'bag.title': 'Maulizo yako', 'bag.close': 'Funga maulizo',
      'bag.empty': 'Bado hakuna kitu. Ongeza vipande unavyotaka kuuliza kuhusu.', 'bag.remove': 'Ondoa', 'bag.remove.label': 'Ondoa {name}',
      'form.name': 'Jina lako *', 'form.name.placeholder': 'mf. Amina',
      'form.area': 'Eneo la kupelekewa *', 'form.area.placeholder': 'Mji au eneo',
      'form.notes': 'Maelezo (si lazima)', 'form.notes.placeholder': 'Rangi, ukubwa, tukio…',
      'form.confirm': 'Bei na upatikanaji vitathibitishwa na muuzaji.', 'form.send': 'Tuma ulizo',
      'wish.eyebrow': 'VIPENDWA VYAKO', 'wish.title': 'Vipande ulivyohifadhi', 'wish.close': 'Funga vipendwa',
      'wish.empty': 'Vipande utakavyohifadhi vitakusubiri hapa.', 'wish.foot': 'Vipendwa vyako vimehifadhiwa kwenye kivinjari hiki, kwenye kifaa hiki.',
      'wish.add': 'Ongeza kwenye maulizo',
      'modal.close': 'Funga maelezo ya bidhaa', 'modal.zoom': 'Kuza picha', 'modal.unzoom': 'Punguza picha',
      'modal.zoom.hint': 'Gusa kukuza', 'modal.unzoom.hint': 'Gusa kupunguza',
      'spec.material': 'Malighafi', 'spec.size': 'Ukubwa', 'spec.availability': 'Upatikanaji',
      'modal.add': 'Ongeza kwenye maulizo', 'modal.save': 'Hifadhi', 'modal.saved': 'Kimehifadhiwa',
      'modal.whatsapp': 'Uliza kuhusu kipande hiki WhatsApp', 'modal.related': 'Unaweza pia kupenda',
      'toast.added': '{name} kimeongezwa kwenye maulizo yako.', 'toast.already': 'Kipande hicho tayari kipo kwenye maulizo yako.',
      'toast.removed': 'Kipande kimeondolewa kwenye maulizo yako.',
      'toast.wish.added': '{name} kimehifadhiwa kwenye vipendwa.', 'toast.wish.removed': '{name} kimeondolewa kwenye vipendwa.',
      'toast.copied': 'Ulizo limenakiliwa. Libandike kwenye WhatsApp ili kulituma.', 'toast.nowa': 'WhatsApp bado haijawekwa.',
      'status.opened': 'WhatsApp imefunguliwa na ulizo lako. Hakiki ujumbe kisha bonyeza Tuma.',
      'status.copied': 'Ulizo lako limenakiliwa. Libandike kwenye mazungumzo ya WhatsApp na muuzaji.',
      'status.nocopy': 'Kunakili hakuwezekani. Tafadhali wasiliana na muuzaji moja kwa moja.',
      'wa.float': 'Ongea nasi WhatsApp', 'wa.float.label': 'Ongea na DC Luxe kupitia WhatsApp (inafunguka kwenye kichupo kipya)',
      'wa.general': 'Habari, ningependa kuuliza kuhusu vito vyenu.',
      'wa.piece': 'Habari Diane, ningependa kuuliza kuhusu {name} ({category}). Kinapatikana, na bei yake ni kiasi gani?',
      'wa.list.intro': 'Habari Diane, ningependa kuuliza kuhusu vipande hivi:', 'wa.list.none': 'Habari Diane, ningependa kuuliza kuhusu vito vyenu.',
      'wa.name': 'Jina', 'wa.area': 'Eneo la kupelekewa', 'wa.notes': 'Maelezo',
      'wa.close': 'Tafadhali nieleze bei, upatikanaji na utaratibu wa usafirishaji. Asante.',
      'footer.top': 'Rudi kwenye mkusanyiko ↑'
    }
  };
  const KEY = 'dcluxe-language';
  let lang = 'en';
  try { lang = localStorage.getItem(KEY) === 'sw' ? 'sw' : 'en'; } catch (_) {}

  const t = (key, vars) => {
    let value = dict[lang][key];
    if (value === undefined) value = dict.en[key];
    if (value === undefined) return undefined;
    if (vars) value = value.replace(/\{(\w+)\}/g, (m, name) => (vars[name] !== undefined ? vars[name] : m));
    return value;
  };

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = t(el.dataset.i18n);
      if (value !== undefined) el.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(';').forEach(pair => {
        const [attr, key] = pair.split(':').map(s => s.trim());
        const value = t(key);
        if (attr && value !== undefined) el.setAttribute(attr, value);
      });
    });
    document.querySelectorAll('[data-sw]').forEach(el => {
      if (el.dataset.en === undefined) el.dataset.en = el.textContent;
      el.textContent = lang === 'sw' && el.dataset.sw ? el.dataset.sw : el.dataset.en;
    });
    const button = document.getElementById('language-toggle');
    if (button) {
      button.textContent = t('lang.button');
      button.setAttribute('aria-label', t('lang.label'));
    }
  }

  function setLanguage(next) {
    lang = next === 'sw' ? 'sw' : 'en';
    try { localStorage.setItem(KEY, lang); } catch (_) {}
    apply();
    document.dispatchEvent(new CustomEvent('dcl:language', { detail: { lang } }));
  }

  window.DCL = { t, get lang() { return lang; }, setLanguage, apply };

  const start = () => {
    apply();
    const button = document.getElementById('language-toggle');
    if (button) button.addEventListener('click', () => setLanguage(lang === 'en' ? 'sw' : 'en'));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
