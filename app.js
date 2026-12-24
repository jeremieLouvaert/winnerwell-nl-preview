/* ==========================================================================
   Winnerwell® NL — 1:1 FF Shop (Réduce®) Interactive Storefront
   Full-Width Warm Putty Canvas (#EAE9E5) · 160-SKU Live Catalog
   ========================================================================== */
(() => {
  const FREE_SHIPPING_EUR = 150;
  const ENTITY = {
    name: 'CanvasCamp BV',
    address: 'Legen Heirweg 23 E, 9890 Gavere, België',
    vat: 'BE 0822.182.688',
    email: 'info@canvascamp.com',
    phone: '+32 9 352 01 01',
  };

  const ARROW_SVG = `<span class="circle-arrow" aria-hidden="true"><svg viewBox="0 0 12 12"><line x1="2" y1="6" x2="10" y2="6"/><polyline points="6.5,2.5 10,6 6.5,9.5"/></svg></span>`;

  const I18N = {
    nl: {
      menu: 'Menu',
      close: 'Sluiten',
      bag: 'Bag',
      marquee: 'Gratis verzending vanaf €150 in de Benelux — Officiële Winnerwell dealer door CanvasCamp BV',
      tagline: 'Precisie houtkachels\nvoor tijdloos buitenleven.',
      catAll: 'Show All',
      catStoves: 'Houtkachels',
      catPipes: 'Pijpen & Bescherming',
      catCooking: 'Koken & Vuurschalen',
      statement: 'Winnerwell is een zorgvuldig samengestelde collectie draagbare 304 RVS en titanium houtkachels, waar warmte, vakmanschap en tijdloos ontwerp samenkomen voor elk seizoen in de open lucht.',
      spotlightLabel: 'Nomad View & Flue System',
      spotlightCopy: 'Gebouwd uit hoogwaardig AISI 304 roestvrij staal met hittebestendig keramisch kijkglas. Modulair uit te breiden met ovens, watertanks, triple-wall hittebeschermers en exact passende rookkanalen in Ø 53, 63 en 89 mm.',
      spotlightBtn: 'Shop Nu',
      aboutCopy: 'Winnerwell® Benelux wordt beheerd door CanvasCamp BV in Gavere, België. Elke kachel en accessoire in onze webshop is geselecteerd op duurzaamheid, directe beschikbaarheid en duidelijke technische compatibiliteit.',
      aboutBtn: 'Over & Contact',
      newsletterLabel: 'Schrijf je in voor nieuws en ontvang 10% welkomstkorting.',
      newsletterPlaceholder: 'Jouw e-mailadres',
      newsletterBtn: 'Inschrijven',
      newsletterDone: 'Ingeschreven — bedankt! Welkomstbericht verstuurd.',
      terms: 'Algemene Voorwaarden',
      privacy: 'Privacyverklaring',
      returns: 'Retourneren & Herroeping',
      guides: 'Gidsen',
      stockists: 'Dealers',
      contact: 'Contact',
      shop: 'Shop',
      addToBag: 'In winkelwagen',
      addedToast: 'Toegevoegd aan bag',
      emptyCart: 'Je bag is momenteel leeg.',
      subtotal: 'Subtotaal',
      checkout: 'Ga door naar kassa',
      remove: 'Verwijder',
      vatNote: 'Incl. BTW · Verzendkosten berekend bij kassa',
      noteLabel: 'Bestelnotitie (optioneel)',
      notePlaceholder: 'Bijv. gewenste leverdatum of B2B referentie',
      shipUnlocked: 'Gratis verzending binnen de Benelux geactiveerd.',
      shipRemaining: 'Nog {amt} voor gratis verzending.',
      searchPlaceholder: 'Zoek op naam, SKU of pijpdiameter (bijv. 910234, 63mm)...',
      soldOut: 'Uitverkocht (Draft)',
      noResults: 'Geen producten gevonden voor deze filters.',
      clearFilters: 'Wis filters',
      all: 'Alles',
      activeOnly: 'Op voorraad (53)',
      showDrafts: 'Inclusief draft (160)',
      sortFeatured: 'Aanbevolen',
      sortPriceAsc: 'Prijs: laag → hoog',
      sortPriceDesc: 'Prijs: hoog → laag',
      sortName: 'Naam: A–Z',
      pipeTitle: 'Pijpdiameter & compatibiliteit',
      specs: 'Specificaties',
      pipeGuide: 'Pijpdiameter & maatgids',
      delivery: 'Levering & retourneren',
      safety: 'Veiligheid & onderhoud',
      checkoutToast: 'Shopify Checkout gekoppeld bij theme upload — {n} item(s), {t}',
      viewAll: 'Bekijk alles',
    },
    en: {
      menu: 'Menu',
      close: 'Close',
      bag: 'Bag',
      marquee: 'Free Benelux shipping on orders over €150 — Official Winnerwell dealer operated by CanvasCamp BV',
      tagline: 'Curated wood stoves\nfor timeless open air.',
      catAll: 'Show All',
      catStoves: 'Wood Stoves',
      catPipes: 'Flue Pipes & Guards',
      catCooking: 'Cooking & Firepits',
      statement: 'Winnerwell is a carefully curated collection of portable 304 stainless steel and titanium wood stoves, uniting warmth, durability, and timeless design for every season outdoors.',
      spotlightLabel: 'Nomad View & Flue System',
      spotlightCopy: 'Engineered from heavy-gauge AISI 304 stainless steel with heat-resistant ceramic viewing glass. Modularly expandable with ovens, water tanks, triple-wall protectors, and precision flue sections in Ø 53, 63, and 89 mm.',
      spotlightBtn: 'Shop Now',
      aboutCopy: 'Winnerwell® Benelux is operated by CanvasCamp BV in Gavere, Belgium. Every stove and accessory in our catalog is selected for lasting craftsmanship, honest stock status, and clear technical compatibility.',
      aboutBtn: 'About & Contact',
      newsletterLabel: 'Subscribe to our Newsletter and receive a 10% welcome discount.',
      newsletterPlaceholder: 'Your e-mail',
      newsletterBtn: 'Subscribe',
      newsletterDone: 'Subscribed — thank you for joining.',
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy',
      returns: 'Shipping & Returns',
      guides: 'Guides',
      stockists: 'Stockists',
      contact: 'Contact',
      shop: 'Shop',
      addToBag: 'Add to bag',
      addedToast: 'Added to bag',
      emptyCart: 'Your bag is currently empty.',
      subtotal: 'Subtotal',
      checkout: 'Proceed to checkout',
      remove: 'Remove',
      vatNote: 'Incl. VAT · Shipping calculated at checkout',
      noteLabel: 'Order note (optional)',
      notePlaceholder: 'E.g. delivery instructions or B2B reference',
      shipUnlocked: 'Free Benelux shipping unlocked.',
      shipRemaining: '{amt} away from free shipping.',
      searchPlaceholder: 'Search by name, SKU, or pipe diameter (e.g. 910234, 63mm)...',
      soldOut: 'Sold out (Draft)',
      noResults: 'No products match the selected filters.',
      clearFilters: 'Clear filters',
      all: 'All',
      activeOnly: 'In stock (53)',
      showDrafts: 'Include drafts (160)',
      sortFeatured: 'Featured',
      sortPriceAsc: 'Price: low → high',
      sortPriceDesc: 'Price: high → low',
      sortName: 'Name: A–Z',
      pipeTitle: 'Pipe diameter & compatibility',
      specs: 'Specifications',
      pipeGuide: 'Pipe diameter & fit guide',
      delivery: 'Delivery & returns',
      safety: 'Safety & maintenance',
      checkoutToast: 'Shopify Checkout connects on theme upload — {n} item(s), {t}',
      viewAll: 'View all',
    },
  };

  const GUIDES = [
    {
      id: 'pipe-diameters',
      date: '12/24/26',
      img: './assets/editorial/journal_1.jpg',
      cat: { nl: 'Pijpdiameters', en: 'Pipe Diameters' },
      title: {
        nl: 'De juiste pijpdiameter kiezen',
        en: 'Choosing the right pipe diameter',
      },
      body: {
        nl: `<p>Elke Winnerwell tentkachel werkt met één vaste pijpdiameter. Onderdelen zijn onderling <strong>niet</strong> uitwisselbaar zonder adapter:</p>
             <ul>
               <li><strong>Small (S) — Ø 53 mm / 2.1 inch:</strong> Nomad S, Woodlander S en compacte 1–2 persoons tenten.</li>
               <li><strong>Medium (M) — Ø 63 mm / 2.5 inch:</strong> Nomad M, Woodlander M, Double View M. Ideaal voor Sibley Bell tenten 300–450.</li>
               <li><strong>Large (L) — Ø 89 mm / 3.5 inch:</strong> Nomad L, Woodlander L, External Air L. Voor Sibley 500–600 en overkappingen.</li>
             </ul>
             <p>Overgang nodig van Small naar Medium? Gebruik de officiële <strong>Pipe Adapter S → M (SKU 910472)</strong>.</p>`,
        en: `<p>Every Winnerwell tent stove is built around one fixed flue diameter. Components cannot be mixed across sizes without an adapter:</p>
             <ul>
               <li><strong>Small (S) — Ø 53 mm / 2.1 inch:</strong> Nomad S, Woodlander S, compact 1–2 person tents.</li>
               <li><strong>Medium (M) — Ø 63 mm / 2.5 inch:</strong> Nomad M, Woodlander M, Double View M. Built for Sibley Bell tents 300–450.</li>
               <li><strong>Large (L) — Ø 89 mm / 3.5 inch:</strong> Nomad L, Woodlander L, External Air L. Built for Sibley 500–600 and cabins.</li>
             </ul>
             <p>Need to step up from Small to Medium? Use the <strong>Pipe Adapter S → M (SKU 910472)</strong>.</p>`,
      },
    },
    {
      id: 'first-burn',
      date: '12/18/26',
      img: './assets/editorial/journal_2.jpg',
      cat: { nl: 'Installatie', en: 'Installation' },
      title: {
        nl: 'Eerste keer schoonstoken & veiligheid',
        en: 'First burn-in & tent safety',
      },
      body: {
        nl: `<p>Stook een nieuwe kachel altijd eerst <strong>1–2 uur buiten</strong> in de open lucht schoon om eventuele productieresten te laten verdampen voordat je hem in een tent opstelt.</p>
             <ul>
               <li>Plaats een brandwerende mat onder de kachel.</li>
               <li>Gebruik een <strong>Triple-Wall Heat Protector</strong> en silicone Flashing Kit bij de dakdoorvoer.</li>
               <li>Houd minimaal 40 cm afstand tot tentdoek en monteer altijd een CO-melder.</li>
             </ul>`,
        en: `<p>Always cure a new stove with a <strong>1–2 hour outdoor burn-in</strong> before placing it inside a tent so residual oils burn off cleanly.</p>
             <ul>
               <li>Place a fireproof mat directly underneath the firebox.</li>
               <li>Use a <strong>Triple-Wall Heat Protector</strong> with a silicone Flashing Kit at the roof exit.</li>
               <li>Maintain at least 40 cm clearance and always mount a certified CO detector.</li>
             </ul>`,
      },
    },
    {
      id: 'maintenance',
      date: '12/10/26',
      img: './assets/editorial/journal_3.jpg',
      cat: { nl: 'Onderhoud', en: 'Maintenance' },
      title: {
        nl: 'Onderhoud van 304 RVS & glas',
        en: 'Caring for 304 steel & glass',
      },
      body: {
        nl: `<p>Stook bij voorkeur droog, onbehandeld hout (&lt; 20% vocht). Reinig na elke trip het rookkanaal met een passende <strong>Pipe Brush (S/M/L)</strong> en veeg keramisch glas schoon met een vochtige doek en koude witte as.</p>`,
        en: `<p>Burn seasoned, untreated firewood (&lt; 20% moisture). Sweep the flue after each trip with a matching <strong>Pipe Brush (S/M/L)</strong> and polish ceramic viewing glass with a damp cloth and cold white ash.</p>`,
      },
    },
  ];

  const STOCKISTS = [
    { name: 'CanvasCamp BV', badge: 'HQ / FLAGSHIP', location: 'Legen Heirweg 23 E, 9890 Gavere', country: 'BE', services: ['Showroom', 'B2B', 'Afhaling'], link: '#/contact', label: 'Contact' },
    { name: 'Winnerwell NL Distributie', badge: 'OFFICIAL NL', location: 'Veilingweg 1, 5301 KM Zaltbommel', country: 'NL', services: ['Webshop', 'Service'], link: 'mailto:info@canvascamp.com', label: 'E-mail', ext: true },
    { name: 'CanvasCamp EU Online', badge: 'EUROPE', location: 'canvascamp.com/nl', country: 'BE', services: ['Webshop', 'Showroom', 'B2B'], link: 'https://www.canvascamp.com/nl', label: 'Website', ext: true },
  ];

  const PIPE_SPECS = {
    '53mm': {
      mm: 'Ø 53 mm',
      sub: '2.1 inch — Small (S)',
      title: { nl: 'Compacte tenten & solo-expedities', en: 'Compact shelters & solo trips' },
      desc: { nl: 'Combineer uitsluitend Small pijpdelen, vonkenvangers en luchtregelaars met Small kachels (53 mm / 2.1").', en: 'Pair exclusively with Small flue sections, spark arrestors, and controllers (53 mm / 2.1").' },
      rows: [{ k: 'Diameter', v: '53 mm / 2.1"' }, { k: 'Series', v: 'Nomad S · Woodlander S' }, { k: 'Tent', v: '1–2 persoons' }, { k: 'Adapter → M', v: 'SKU 910472' }],
    },
    '63mm': {
      mm: 'Ø 63 mm',
      sub: '2.5 inch — Medium (M)',
      title: { nl: 'Bell tenten, tipi & 2–4 personen', en: 'Bell tents, tipis & 2–4 campers' },
      desc: { nl: 'De standaardmaat voor Sibley Bell tenten (300–450). Past op alle Medium 63 mm / 2.5" aansluitingen.', en: 'The go-to diameter for Sibley Bell tents (300–450). Fits all Medium 63 mm / 2.5" outlets.' },
      rows: [{ k: 'Diameter', v: '63 mm / 2.5"' }, { k: 'Series', v: 'Nomad M · Woodlander M · Double View M' }, { k: 'Tent', v: 'Sibley 300–450' }, { k: 'Flashing', v: 'SKU 910311' }],
    },
    '89mm': {
      mm: 'Ø 89 mm',
      sub: '3.5 inch — Large (L)',
      title: { nl: 'Grote bell tenten & glamping', en: 'Large bell tents & glamping' },
      desc: { nl: 'Maximale trek en warmteafgifte voor grote ruimtes en 4-seizoenen gebruik (89 mm / 3.5").', en: 'Maximum draft and heat output for spacious shelters and four-season stays (89 mm / 3.5").' },
      rows: [{ k: 'Diameter', v: '89 mm / 3.5"' }, { k: 'Series', v: 'Nomad L · Woodlander L · External Air L' }, { k: 'Tent', v: 'Sibley 500–600' }, { k: 'Flashing', v: 'SKU 910452' }],
    },
  };

  const state = {
    lang: 'nl',
    catalog: null,
    cart: JSON.parse(localStorage.getItem('ww_cart') || '[]'),
    filters: { collection: 'all', pipe: 'all', includeDrafts: false, sort: 'featured' },
    activePipeTab: '63mm',
    stockistCountry: 'all',
    stockistService: 'all',
    activeLegal: 'terms',
  };

  const t = (k) => I18N[state.lang][k] ?? k;
  const fmtEUR = (v) =>
    new Intl.NumberFormat(state.lang === 'nl' ? 'nl-NL' : 'en-GB', { style: 'currency', currency: 'EUR' }).format(Number(v) || 0);
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const qs = (s, r = document) => r.querySelector(s);
  const qsa = (s, r = document) => [...r.querySelectorAll(s)];
  const saveCart = () => localStorage.setItem('ww_cart', JSON.stringify(state.cart));

  let toastTimer;
  const showToast = (msg) => {
    const el = qs('#toast');
    el.textContent = msg;
    el.classList.add('is-open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-open'), 2600);
  };

  const closeAll = () => {
    qs('#cartDrawer').classList.remove('is-open');
    qs('#searchModal').classList.remove('is-open');
    qs('#readerModal').classList.remove('is-open');
    qs('#menuDrawer').classList.remove('is-open');
    qs('#menuToggle').setAttribute('aria-expanded', 'false');
    qs('#menuToggle').textContent = t('menu');
    qs('#overlay').classList.remove('is-open');
    document.body.classList.remove('scroll-locked');
  };

  const openOverlayEl = (id) => {
    closeAll();
    qs('#overlay').classList.add('is-open');
    qs(id).classList.add('is-open');
    document.body.classList.add('scroll-locked');
  };

  const blueprintHTML = (sku, small = false) => `
    <div class="bp-placeholder" ${small ? 'style="padding:6px;gap:4px;"' : ''}>
      <svg viewBox="0 0 64 64" ${small ? 'style="width:24px;height:24px;"' : ''} aria-hidden="true">
        <circle cx="32" cy="32" r="20"/><line x1="32" y1="6" x2="32" y2="58"/><line x1="6" y1="32" x2="58" y2="32"/>
      </svg>
      ${small ? '' : `<span class="mono-sm">${esc(sku || 'WINNERWELL')}</span>`}
    </div>`;

  // Cart
  const cartTotals = () => {
    let count = 0;
    let total = 0;
    for (const ci of state.cart) {
      const p = state.catalog.products.find((x) => x.sku === ci.sku);
      if (p) {
        count += ci.qty;
        total += p.price * ci.qty;
      }
    }
    return { count, total };
  };

  const addToCart = (sku, qty = 1) => {
    const p = state.catalog.products.find((x) => x.sku === sku);
    if (!p || !p.in_stock) return;
    const ex = state.cart.find((c) => c.sku === sku);
    if (ex) ex.qty = Math.min(Math.max(1, p.stock_qty), ex.qty + qty);
    else state.cart.push({ sku, qty: Math.min(Math.max(1, p.stock_qty), qty) });
    saveCart();
    renderCart();
    showToast(t('addedToast'));
    openOverlayEl('#cartDrawer');
  };

  const updateCartQty = (sku, qty) => {
    if (qty <= 0) state.cart = state.cart.filter((c) => c.sku !== sku);
    else {
      const ci = state.cart.find((c) => c.sku === sku);
      const p = state.catalog.products.find((x) => x.sku === sku);
      if (ci && p) ci.qty = Math.min(Math.max(1, p.stock_qty), qty);
    }
    saveCart();
    renderCart();
  };

  const renderCart = () => {
    if (!state.catalog) return;
    const { count, total } = cartTotals();
    qs('#cartCount').textContent = count;
    qs('#bagLabel').textContent = t('bag');
    qs('#drawerTitle').textContent = `${t('bag')} (${count})`;
    qs('#drawerCloseBtn').textContent = `${t('close')} ×`;
    qs('#cartNoteLabel').textContent = t('noteLabel');
    qs('#cartNoteInput').placeholder = t('notePlaceholder');
    qs('#cartSubtotalLabel').textContent = t('subtotal');
    qs('#cartSubtotal').textContent = fmtEUR(total);
    qs('#cartVatNote').textContent = t('vatNote');
    qs('#checkoutBtn').textContent = `${t('checkout')} →`;

    const pct = Math.min(100, (total / FREE_SHIPPING_EUR) * 100);
    qs('#shippingFill').style.width = `${pct}%`;
    qs('#shippingMsg').textContent =
      total >= FREE_SHIPPING_EUR ? t('shipUnlocked') : t('shipRemaining').replace('{amt}', fmtEUR(FREE_SHIPPING_EUR - total));

    const body = qs('#cartItems');
    if (state.cart.length === 0) {
      body.innerHTML = `<div class="cart-empty"><p style="margin:0 0 18px;">${esc(t('emptyCart'))}</p><a href="#/shop" class="pill-btn" data-close-all>${esc(t('catAll'))} ${ARROW_SVG}</a></div>`;
      return;
    }
    body.innerHTML = state.cart
      .map((ci) => {
        const p = state.catalog.products.find((x) => x.sku === ci.sku);
        if (!p) return '';
        return `
        <div class="cart-item">
          <div class="cart-item-img">${p.image_main ? `<img src="${esc(p.image_main)}" alt="${esc(p.title)}">` : blueprintHTML(p.sku, true)}</div>
          <div>
            <div class="cart-item-top">
              <a href="#/product/${encodeURIComponent(p.handle)}" class="cart-item-title" data-close-all>${esc(p.title)}</a>
              <span class="price">${fmtEUR(p.price * ci.qty)}</span>
            </div>
            <div style="font-size:11px;color:var(--muted);margin-top:3px;">SKU ${esc(p.sku)}${p.pipe_code ? ` · ${esc(p.pipe_code)}` : ''}</div>
            <div class="cart-item-foot">
              <div class="qty-stepper" style="height:30px;width:90px;">
                <button type="button" class="qty-btn" data-qty-sku="${esc(p.sku)}" data-qty-val="${ci.qty - 1}">−</button>
                <span class="qty-val">${ci.qty}</span>
                <button type="button" class="qty-btn" data-qty-sku="${esc(p.sku)}" data-qty-val="${ci.qty + 1}">+</button>
              </div>
              <button type="button" style="font-size:11px;color:var(--muted);text-decoration:underline;" data-qty-sku="${esc(p.sku)}" data-qty-val="0">${esc(t('remove'))}</button>
            </div>
          </div>
        </div>`;
      })
      .join('');
  };

  // Shell
  const renderShell = () => {
    document.documentElement.lang = state.lang;
    qs('#searchInput').placeholder = t('searchPlaceholder');

    const menuOpen = qs('#menuDrawer').classList.contains('is-open');
    qs('#menuToggle').textContent = menuOpen ? t('close') : t('menu');

    qs('#menuDrawer').innerHTML = `
      <div class="menu-drawer-grid">
        <div class="menu-big-links">
          <a href="#/shop" class="menu-big-link" data-close-all><span>${esc(t('catAll'))}</span>${ARROW_SVG}</a>
          <a href="#/collection/houtkachels" class="menu-big-link" data-close-all><span>${esc(t('catStoves'))}</span>${ARROW_SVG}</a>
          <a href="#/collection/pijpen-warmtebescherming" class="menu-big-link" data-close-all><span>${esc(t('catPipes'))}</span>${ARROW_SVG}</a>
          <a href="#/collection/koken-bbq-vuurschalen" class="menu-big-link" data-close-all><span>${esc(t('catCooking'))}</span>${ARROW_SVG}</a>
          <a href="#/guides" class="menu-big-link" data-close-all><span>${esc(t('guides'))}</span>${ARROW_SVG}</a>
        </div>
        <div class="menu-sub-col">
          <h4>Collecties</h4>
          <ul class="menu-sub-list">
            ${(state.catalog?.collections || [])
              .map((c) => `<li><a href="#/collection/${c.handle}" data-close-all>${esc(state.lang === 'nl' ? c.title_nl : c.title_en)} (${c.active})</a></li>`)
              .join('')}
          </ul>
          <h4>Service &amp; Netwerk</h4>
          <ul class="menu-sub-list">
            <li><a href="#/stockists" data-close-all>${esc(t('stockists'))}</a></li>
            <li><a href="#/contact" data-close-all>${esc(t('contact'))}</a></li>
            <li><a href="#/legal/terms" data-close-all>${esc(t('terms'))}</a></li>
            <li><a href="#/migration-audit" data-close-all>CSV &amp; 301 Audit</a></li>
          </ul>
        </div>
      </div>
      <div class="menu-drawer-foot">
        <span style="font-size:12px;color:var(--muted);">${esc(ENTITY.name)} · ${esc(ENTITY.address)} · ${esc(ENTITY.vat)}</span>
        <select class="ff-lang-select" data-lang-select aria-label="Language">
          <option value="nl" ${state.lang === 'nl' ? 'selected' : ''}>Nederlands (NL)</option>
          <option value="en" ${state.lang === 'en' ? 'selected' : ''}>English (EN)</option>
        </select>
      </div>`;

    qs('#newsletterSlot').innerHTML = `
      <div class="ff-newsletter">
        <span class="ff-newsletter-label">${esc(t('newsletterLabel'))}</span>
        <form class="ff-newsletter-form" id="newsletterForm">
          <input type="email" class="ff-newsletter-input" required placeholder="${esc(t('newsletterPlaceholder'))}" aria-label="Email">
          <button type="submit" class="pill-btn pill-btn-dark">${esc(t('newsletterBtn'))} <span class="pill-arrow">→</span></button>
        </form>
      </div>`;

    qs('#siteFooter').innerHTML = `
      <div class="ff-footer-grid">
        <div class="ff-footer-col">
          <span><strong>© 2026 Winnerwell<sup>®</sup></strong></span>
          <span class="ff-footer-muted">${esc(ENTITY.name)} · ${esc(ENTITY.vat)}</span>
          <span class="ff-footer-muted">${esc(ENTITY.address)}</span>
        </div>
        <div class="ff-footer-col">
          <a href="#/legal/terms">${esc(t('terms'))}</a>
          <a href="#/legal/returns">${esc(t('returns'))}</a>
          <a href="#/legal/privacy">${esc(t('privacy'))}</a>
        </div>
        <div class="ff-footer-col">
          <a href="#/guides">${esc(t('guides'))}</a>
          <a href="#/stockists">${esc(t('stockists'))}</a>
          <a href="#/contact">${esc(t('contact'))}</a>
          <a href="#/migration-audit" class="ff-footer-muted">CSV &amp; 301 Audit</a>
        </div>
        <div class="ff-footer-col" style="align-items:flex-end;">
          <select class="ff-lang-select" data-lang-select aria-label="Language">
            <option value="nl" ${state.lang === 'nl' ? 'selected' : ''}>Nederlands</option>
            <option value="en" ${state.lang === 'en' ? 'selected' : ''}>English</option>
          </select>
        </div>
      </div>`;
  };

  // Pure FF Shop borderless product card
  const ffCardHTML = (p, opts = {}) => {
    const isSale = p.compare_at_price > p.price;
    const flag = !p.in_stock
      ? `<span class="ff-card-flag is-draft">Draft</span>`
      : opts.badge
      ? `<span class="ff-card-flag">${esc(opts.badge)}</span>`
      : p.pipe_code
      ? `<span class="ff-card-flag" style="color:var(--muted);font-weight:500;">${esc(p.pipe_code)}</span>`
      : '';
    return `
      <article class="ff-card">
        <a href="#/product/${encodeURIComponent(p.handle)}" class="ff-card-media">
          ${p.image_main ? `<img src="${esc(p.image_main)}" alt="${esc(p.title)}" ${opts.eager ? '' : 'loading="lazy"'}>` : blueprintHTML(p.sku)}
          ${isSale ? `<span class="ff-card-circle-sale">${Math.round((1 - p.price / p.compare_at_price) * 100)}%</span>` : ''}
          ${p.in_stock ? `<button type="button" class="ff-quick-add" data-quick-add="${esc(p.sku)}">+ ${esc(t('addToBag'))}</button>` : ''}
        </a>
        <div class="ff-card-meta">
          <h3 class="ff-card-title"><a href="#/product/${encodeURIComponent(p.handle)}">${esc(p.title.replace('Winnerwell ', ''))}</a></h3>
          ${flag}
        </div>
        <div class="ff-card-price">${fmtEUR(p.price)}${isSale ? `<s>${fmtEUR(p.compare_at_price)}</s>` : ''}</div>
      </article>`;
  };

  // Pipe compatibility section
  const pipeSectionHTML = () => {
    const active = state.activePipeTab;
    const spec = PIPE_SPECS[active];
    const items = state.catalog.products.filter((p) => p.pipe_code === active && p.in_stock).slice(0, 8);
    return `
      <section class="pipe-section" data-pipe-section>
        <div class="section-head-ff">
          <h2 class="section-title-ff">${esc(t('pipeTitle'))}</h2>
          <a href="#/guides" class="pill-btn">${esc(t('viewAll'))} <span class="pill-arrow">→</span></a>
        </div>
        <div class="pipe-tabs" role="tablist">
          ${['53mm', '63mm', '89mm']
            .map(
              (k) => `
            <button type="button" class="pipe-tab ${active === k ? 'is-active' : ''}" data-pipe-select="${k}" role="tab" aria-selected="${active === k}">
              <span class="pipe-tab-mm">${PIPE_SPECS[k].mm}</span>
              <span class="pipe-tab-sub">${PIPE_SPECS[k].sub}</span>
            </button>`
            )
            .join('')}
        </div>
        <div class="pipe-panel">
          <div>
            <h3 style="margin:0 0 8px;font-size:19px;font-weight:600;letter-spacing:-0.02em;">${esc(spec.title[state.lang])}</h3>
            <p style="margin:0 0 18px;font-size:13px;color:var(--muted);max-width:48ch;">${esc(spec.desc[state.lang])}</p>
            <dl class="pipe-spec-list">
              ${spec.rows.map((r) => `<div class="pipe-spec-row"><dt>${esc(r.k)}</dt><dd class="tabular">${esc(r.v)}</dd></div>`).join('')}
            </dl>
          </div>
          <div>
            <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.04em;color:var(--muted);margin-bottom:14px;">
              ${state.lang === 'nl' ? 'Direct leverbare onderdelen' : 'In-stock components'} (${items.length})
            </div>
            <div class="compat-chips">
              ${items.map((p) => `<a href="#/product/${encodeURIComponent(p.handle)}" class="chip">${esc(p.title.replace('Winnerwell ', ''))}</a>`).join('')}
            </div>
            <div style="margin-top:22px;">
              <a href="#/shop?pipe=${active}" class="pill-btn pill-btn-dark">Filter ${spec.mm} <span class="pill-arrow">→</span></a>
            </div>
          </div>
        </div>
      </section>`;
  };

  // HOME — 1:1 FF Shop (Réduce®) Architecture
  const renderHome = () => {
    const bySku = (s) => state.catalog.products.find((p) => p.sku === s);
    const gridItems = [
      { p: bySku('910234'), badge: 'New' },
      { p: bySku('910235') },
      { p: bySku('910434'), badge: 'New' },
      { p: bySku('910362') },
      { editorial: true },
      { p: bySku('910311') },
      { p: bySku('910452') },
      { p: bySku('910301') },
      { p: bySku('910398') },
    ];

    const mq = `<span>${esc(t('marquee'))}</span>`;

    return `
      <!-- 1/3 + 2/3 Full-Bleed Split Hero -->
      <section class="ff-hero">
        <div class="ff-hero-left">
          <p class="ff-hero-tagline">${esc(t('tagline')).replace('\n', '<br>')}</p>
          <div class="ff-hero-cats">
            <a href="#/shop" class="ff-cat-row"><span>${esc(t('catAll'))}</span>${ARROW_SVG}</a>
            <a href="#/collection/houtkachels" class="ff-cat-row"><span>${esc(t('catStoves'))}</span>${ARROW_SVG}</a>
            <a href="#/collection/pijpen-warmtebescherming" class="ff-cat-row"><span>${esc(t('catPipes'))}</span>${ARROW_SVG}</a>
            <a href="#/collection/koken-bbq-vuurschalen" class="ff-cat-row"><span>${esc(t('catCooking'))}</span>${ARROW_SVG}</a>
          </div>
        </div>
        <div class="ff-hero-right">
          <div class="ff-hero-stage">
            <img src="./assets/editorial/hero_stove.jpg" alt="Winnerwell 304 Stainless Steel Tent Wood Stove in dry meadow grass">
            <div class="ff-hero-badge"><span>304</span><span>RVS</span></div>
          </div>
        </div>
      </section>

      <!-- Scrolling Marquee -->
      <div class="marquee" aria-label="Shipping notice">
        <div class="marquee-track">${mq}${mq}${mq}${mq}${mq}${mq}</div>
      </div>

      <!-- Centered Manifesto Statement -->
      <section class="ff-statement">
        <p>${esc(t('statement'))}</p>
      </section>

      <!-- Borderless 3-Col Gallery Grid w/ Center Editorial Macro Photo -->
      <section class="ff-grid-section">
        <div class="ff-product-grid">
          ${gridItems
            .map((slot) => {
              if (slot.editorial) {
                return `<div class="ff-card"><div class="ff-card-media is-photo"><img src="./assets/editorial/grid_detail.jpg" alt="Brushed 304 stainless steel flue pipe macro detail"></div></div>`;
              }
              return slot.p ? ffCardHTML(slot.p, { eager: true, badge: slot.badge }) : '';
            })
            .join('')}
        </div>
      </section>

      <!-- Full-Width Dramatic B&W Campaign Banner -->
      <section class="ff-banner">
        <div class="ff-banner-frame">
          <img src="./assets/editorial/banner_bw.jpg" alt="Winnerwell wood stove in misty Nordic meadow campaign">
        </div>
      </section>

      <!-- Asymmetric Spotlight Split ("Out Now") -->
      <section class="ff-spotlight">
        <div></div>
        <div class="ff-spotlight-box">
          <div class="ff-spotlight-label">${esc(t('spotlightLabel'))}</div>
          <p class="ff-spotlight-copy">${esc(t('spotlightCopy'))}</p>
          <a href="#/product/winnerwell-nomad-cook-camping-stove-s" class="pill-btn">${esc(t('spotlightBtn'))} <span class="pill-arrow">→</span></a>
        </div>
      </section>

      <!-- Pipe Diameter Compatibility Matrix -->
      ${pipeSectionHTML()}

      <!-- 3-Col Editorial Journal / Guides -->
      <section class="ff-grid-section" style="padding-top:clamp(56px,7vw,96px);padding-bottom:0;">
        <div class="ff-journal-grid">
          ${GUIDES.map(
            (g) => `
            <button type="button" class="ff-journal-card" data-open-guide="${g.id}">
              <div class="ff-journal-img"><img src="${g.img}" alt="${esc(g.title[state.lang])}" loading="lazy"></div>
              <div class="ff-journal-meta">
                <span>${esc(g.title[state.lang])}</span>
                <span class="ff-journal-date">${g.date}</span>
              </div>
            </button>`
          ).join('')}
        </div>
      </section>

      <!-- Soft Centered About Statement -->
      <section class="ff-about-block">
        <p>${esc(t('aboutCopy'))}</p>
        <a href="#/contact" class="pill-btn">${esc(t('aboutBtn'))} <span class="pill-arrow">→</span></a>
      </section>`;
  };

  // Collection View
  const renderCollection = () => {
    const f = state.filters;
    let list = [...state.catalog.products];
    if (!f.includeDrafts) list = list.filter((p) => p.status === 'active');
    if (f.collection !== 'all') list = list.filter((p) => p.collection === f.collection);
    if (f.pipe !== 'all') list = list.filter((p) => p.pipe_code === f.pipe);

    if (f.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (f.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (f.sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));
    else list.sort((a, b) => (b.in_stock ? 1 : 0) - (a.in_stock ? 1 : 0) || (b.image_main ? 1 : 0) - (a.image_main ? 1 : 0));

    const colObj = state.catalog.collections.find((c) => c.handle === f.collection);
    const title = colObj ? (state.lang === 'nl' ? colObj.title_nl : colObj.title_en) : t('catAll');

    return `
      <section class="page-section">
        <div class="section-head-ff" style="margin-bottom:10px;">
          <h1 class="section-title-ff">${esc(title)}</h1>
          <span style="font-size:12px;color:var(--muted);">${list.length} SKU</span>
        </div>
        <div class="filter-bar">
          <div class="filter-group">
            <button type="button" class="chip ${f.collection === 'all' ? 'is-active' : ''}" data-filter-col="all">${esc(t('all'))}</button>
            ${state.catalog.collections
              .map(
                (c) => `
              <button type="button" class="chip ${f.collection === c.handle ? 'is-active' : ''}" data-filter-col="${c.handle}">
                ${esc((state.lang === 'nl' ? c.title_nl : c.title_en).split(',')[0].split('&')[0].trim())}
              </button>`
              )
              .join('')}
          </div>
          <div class="filter-group">
            <select class="filter-select" id="pipeFilterSelect" aria-label="Pipe diameter">
              <option value="all" ${f.pipe === 'all' ? 'selected' : ''}>${state.lang === 'nl' ? 'Alle pijpmaten' : 'All pipe sizes'}</option>
              <option value="53mm" ${f.pipe === '53mm' ? 'selected' : ''}>Ø 53 mm (Small)</option>
              <option value="63mm" ${f.pipe === '63mm' ? 'selected' : ''}>Ø 63 mm (Medium)</option>
              <option value="89mm" ${f.pipe === '89mm' ? 'selected' : ''}>Ø 89 mm (Large)</option>
            </select>
            <select class="filter-select" id="sortSelect" aria-label="Sort">
              <option value="featured" ${f.sort === 'featured' ? 'selected' : ''}>${esc(t('sortFeatured'))}</option>
              <option value="price-asc" ${f.sort === 'price-asc' ? 'selected' : ''}>${esc(t('sortPriceAsc'))}</option>
              <option value="price-desc" ${f.sort === 'price-desc' ? 'selected' : ''}>${esc(t('sortPriceDesc'))}</option>
              <option value="name" ${f.sort === 'name' ? 'selected' : ''}>${esc(t('sortName'))}</option>
            </select>
            <label class="filter-check">
              <input type="checkbox" id="draftToggle" ${f.includeDrafts ? 'checked' : ''}>
              <span>${esc(f.includeDrafts ? t('showDrafts') : t('activeOnly'))}</span>
            </label>
          </div>
        </div>
        ${
          list.length === 0
            ? `<div class="empty-state"><p style="margin:0 0 18px;color:var(--muted);">${esc(t('noResults'))}</p><button type="button" class="pill-btn pill-btn-dark" id="resetFiltersBtn">${esc(t('clearFilters'))}</button></div>`
            : `<div class="ff-product-grid">${list.map((p) => ffCardHTML(p)).join('')}</div>`
        }
      </section>`;
  };

  // Product Detail Page
  const renderProduct = (handle) => {
    const p = state.catalog.products.find((x) => x.handle === decodeURIComponent(handle));
    if (!p) {
      return `<section class="page-section"><div class="empty-state"><h1>Product niet gevonden</h1><a href="#/shop" class="pill-btn pill-btn-dark" style="margin-top:16px;">${esc(t('catAll'))} →</a></div></section>`;
    }
    const siblings = state.catalog.products
      .filter((x) => x.family_group === p.family_group && x.size_badge && x.sku !== p.sku)
      .concat(p.size_badge ? [p] : [])
      .sort((a, b) => ['S', 'M', 'L', 'XL', 'S→M'].indexOf(a.size_badge) - ['S', 'M', 'L', 'XL', 'S→M'].indexOf(b.size_badge));
    const related = state.catalog.products
      .filter((x) => x.in_stock && x.sku !== p.sku && (x.collection === p.collection || (p.pipe_code && x.pipe_code === p.pipe_code)))
      .slice(0, 3);

    return `
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="#/">Home</a><span>/</span>
        <a href="#/collection/${p.collection}">${esc(state.lang === 'nl' ? p.collection_nl : p.collection_en)}</a><span>/</span>
        <span style="color:var(--ink);">${esc(p.title)}</span>
      </nav>
      <section class="pdp-grid">
        <div class="pdp-gallery">
          <div class="pdp-main-img">
            ${p.image_main ? `<img id="pdpMainImg" src="${esc(p.image_main)}" alt="${esc(p.title)}">` : blueprintHTML(p.sku)}
          </div>
          ${
            p.images.length > 1
              ? `<div class="pdp-thumbs">${p.images.slice(0, 5).map((img, i) => `<button type="button" class="pdp-thumb ${i === 0 ? 'is-active' : ''}" data-thumb-src="${esc(img)}"><img src="${esc(img)}" alt=""></button>`).join('')}</div>`
              : ''
          }
        </div>
        <div class="pdp-info">
          <div class="mono-sm" style="color:var(--muted);display:flex;justify-content:space-between;">
            <span>${esc(p.vendor)}</span><span>SKU ${esc(p.sku)}</span>
          </div>
          <h1 class="pdp-title">${esc(p.title)}</h1>
          <div class="pdp-price-block">
            <span class="pdp-price">${fmtEUR(p.price)}</span>
            ${p.compare_at_price > p.price ? `<s style="color:var(--muted);font-size:15px;">${fmtEUR(p.compare_at_price)}</s>` : ''}
            <span style="font-size:11.5px;color:var(--muted);margin-left:auto;">Incl. BTW · ${esc(p.price_source)}</span>
          </div>
          ${
            siblings.length > 1
              ? `<div><div class="mono-sm" style="color:var(--muted);margin-bottom:8px;">Maten in deze serie</div>
                   <div class="size-pills">${siblings.map((s) => `<a href="#/product/${encodeURIComponent(s.handle)}" class="size-pill ${s.sku === p.sku ? 'is-active' : ''} ${!s.in_stock ? 'is-draft' : ''}">${esc(s.size_badge)}</a>`).join('')}</div>
                 </div>`
              : ''
          }
          <div class="pdp-meta-grid">
            <div class="pdp-meta-cell"><span class="mono-sm">Pijpdiameter</span><span>${esc(p.pipe_label || 'Universeel')}</span></div>
            <div class="pdp-meta-cell"><span class="mono-sm">Materiaal</span><span>${esc(p.material)}</span></div>
            <div class="pdp-meta-cell"><span class="mono-sm">Gewicht</span><span class="tabular">${p.weight_g > 0 ? `${(p.weight_g / 1000).toFixed(2)} kg` : '—'}</span></div>
            <div class="pdp-meta-cell"><span class="mono-sm">Voorraad</span><span>${p.in_stock ? `${p.stock_qty} op voorraad` : 'Draft (0)'}</span></div>
          </div>
          <div class="pdp-buy-row">
            <div class="qty-stepper">
              <button type="button" class="qty-btn" id="pdpQtyDec">−</button>
              <span class="qty-val" id="pdpQtyVal">1</span>
              <button type="button" class="qty-btn" id="pdpQtyInc">+</button>
            </div>
            <button type="button" class="btn btn-primary" id="pdpAddBtn" data-sku="${esc(p.sku)}" ${!p.in_stock ? 'disabled' : ''}>
              ${p.in_stock ? `${esc(t('addToBag'))} — ${fmtEUR(p.price)}` : esc(t('soldOut'))}
            </button>
          </div>
          <div class="accordion-list">
            <div class="accordion-item is-open">
              <button type="button" class="accordion-trigger" data-acc-btn aria-expanded="true"><span>${esc(t('specs'))}</span><span class="accordion-icon"></span></button>
              <div class="accordion-panel"><div class="accordion-inner"><div class="accordion-content">${p.body_html}</div></div></div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger" data-acc-btn aria-expanded="false"><span>${esc(t('pipeGuide'))}</span><span class="accordion-icon"></span></button>
              <div class="accordion-panel"><div class="accordion-inner"><div class="accordion-content"><p>${esc(state.lang === 'nl' ? p.compat_nl : p.compat_en)}</p></div></div></div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger" data-acc-btn aria-expanded="false"><span>${esc(t('delivery'))}</span><span class="accordion-icon"></span></button>
              <div class="accordion-panel"><div class="accordion-inner"><div class="accordion-content"><p>Gratis verzending in de Benelux vanaf €150. 14 dagen wettelijk herroepingsrecht via CanvasCamp BV.</p></div></div></div>
            </div>
          </div>
        </div>
      </section>
      ${related.length ? `<section class="page-section"><div class="section-head-ff"><h2 class="section-title-ff">${state.lang === 'nl' ? 'Combineer met' : 'Pair with'}</h2></div><div class="ff-product-grid">${related.map((x) => ffCardHTML(x)).join('')}</div></section>` : ''}`;
  };

  const renderGuides = () => `
    <section class="page-section">
      <div class="section-head-ff"><h1 class="section-title-ff">${esc(t('guides'))}</h1></div>
      <div class="ff-journal-grid">
        ${GUIDES.map(
          (g) => `
          <button type="button" class="ff-journal-card" data-open-guide="${g.id}">
            <div class="ff-journal-img"><img src="${g.img}" alt="${esc(g.title[state.lang])}"></div>
            <div class="ff-journal-meta"><span>${esc(g.title[state.lang])}</span><span class="ff-journal-date">${g.date}</span></div>
          </button>`
        ).join('')}
      </div>
    </section>
    ${pipeSectionHTML()}`;

  const renderStockists = () => {
    const list = STOCKISTS.filter(
      (s) => (state.stockistCountry === 'all' || s.country === state.stockistCountry) && (state.stockistService === 'all' || s.services.includes(state.stockistService))
    );
    return `
      <section class="page-section">
        <div class="section-head-ff"><h1 class="section-title-ff">${esc(t('stockists'))}</h1></div>
        <div class="filter-bar">
          <div class="filter-group">${['all', 'NL', 'BE'].map((c) => `<button type="button" class="chip ${state.stockistCountry === c ? 'is-active' : ''}" data-stockist-country="${c}">${c === 'all' ? esc(t('all')) : c}</button>`).join('')}</div>
          <div class="filter-group">${['all', 'Showroom', 'Webshop', 'B2B'].map((sv) => `<button type="button" class="chip ${state.stockistService === sv ? 'is-active' : ''}" data-stockist-service="${sv}">${sv === 'all' ? esc(t('all')) : sv}</button>`).join('')}</div>
        </div>
        ${list
          .map(
            (s) => `
          <div class="stockist-row">
            <span class="stockist-name">${esc(s.name)} <span class="badge ${s.country === 'BE' ? 'badge-dark' : ''}">${esc(s.badge)}</span></span>
            <span>${esc(s.location)}</span>
            <span class="mono-sm">${esc(s.country)}</span>
            <span class="stockist-services mono-sm">${esc(s.services.join(' · '))}</span>
            <a href="${esc(s.link)}" ${s.ext ? 'target="_blank" rel="noopener"' : ''} class="pill-btn">${esc(s.label)} <span class="pill-arrow">→</span></a>
          </div>`
          )
          .join('')}
      </section>`;
  };

  const renderContact = () => `
    <section class="page-section">
      <div class="section-head-ff"><h1 class="section-title-ff">${esc(t('contact'))}</h1></div>
      <div class="contact-grid">
        <div>
          <h2 style="margin:0 0 12px;font-size:20px;font-weight:600;">${esc(ENTITY.name)}</h2>
          <p style="margin:0 0 22px;color:var(--muted);">Vragen over pijpdiameters, voorraad of B2B-bestellingen? Neem rechtstreeks contact op met ons team in Gavere.</p>
          <dl class="pipe-spec-list">
            <div class="pipe-spec-row"><dt>Adres</dt><dd>${esc(ENTITY.address)}</dd></div>
            <div class="pipe-spec-row"><dt>BTW / KBO</dt><dd class="tabular">${esc(ENTITY.vat)}</dd></div>
            <div class="pipe-spec-row"><dt>E-mail</dt><dd><a href="mailto:${esc(ENTITY.email)}" style="text-decoration:underline;">${esc(ENTITY.email)}</a></dd></div>
            <div class="pipe-spec-row"><dt>Telefoon</dt><dd class="tabular">${esc(ENTITY.phone)}</dd></div>
          </dl>
        </div>
        <form id="contactForm">
          <div class="form-field"><label for="cName">Naam</label><input id="cName" class="form-input" type="text" required></div>
          <div class="form-field"><label for="cEmail">E-mail</label><input id="cEmail" class="form-input" type="email" required></div>
          <div class="form-field"><label for="cMsg">Bericht</label><textarea id="cMsg" class="form-textarea" required></textarea></div>
          <button type="submit" class="btn btn-primary">Verstuur bericht →</button>
          <div id="contactFormStatus"></div>
        </form>
      </div>
    </section>`;

  const renderLegal = (tab) => {
    state.activeLegal = tab || 'terms';
    const content =
      state.activeLegal === 'privacy'
        ? state.catalog.legal.privacy_nl
        : state.activeLegal === 'returns'
        ? `<h3>Herroepingsrecht &amp; Retourneren (14 dagen)</h3><p>Consumenten kunnen binnen <strong>14 dagen</strong> na ontvangst zonder opgave van redenen herroepen via <a href="mailto:info@canvascamp.com">info@canvascamp.com</a> of +32 9 352 01 01. Retouradres: CanvasCamp BV, Legen Heirweg 23 E, 9890 Gavere, België.</p>`
        : state.catalog.legal.terms_nl;
    return `
      <section class="page-section">
        <div class="section-head-ff"><h1 class="section-title-ff">${esc(state.activeLegal === 'privacy' ? t('privacy') : state.activeLegal === 'returns' ? t('returns') : t('terms'))}</h1></div>
        <div class="legal-layout">
          <nav class="legal-nav">
            <a href="#/legal/terms" class="legal-nav-btn ${state.activeLegal === 'terms' ? 'is-active' : ''}">${esc(t('terms'))}</a>
            <a href="#/legal/privacy" class="legal-nav-btn ${state.activeLegal === 'privacy' ? 'is-active' : ''}">${esc(t('privacy'))}</a>
            <a href="#/legal/returns" class="legal-nav-btn ${state.activeLegal === 'returns' ? 'is-active' : ''}">${esc(t('returns'))}</a>
          </nav>
          <div class="legal-prose">${content}</div>
        </div>
      </section>`;
  };

  const renderAudit = () => {
    const s = state.catalog.summary;
    return `
      <section class="page-section">
        <div class="section-head-ff"><h1 class="section-title-ff">Shopify CSV &amp; 301 Audit</h1></div>
        <div class="pipe-tabs" style="margin-bottom:32px;">
          <div class="pipe-tab"><span class="pipe-tab-mm">${s.imported_products}</span><span class="pipe-tab-sub">${s.active_in_stock} active · ${s.draft_zero_or_neg_stock} draft (${s.excluded_junk} junk excluded)</span></div>
          <div class="pipe-tab"><span class="pipe-tab-mm">€ 119,00</span><span class="pipe-tab-sub">SKU 910235 synced (${s.cc_synced_prices} CC prices matched)</span></div>
          <div class="pipe-tab"><span class="pipe-tab-mm">${s.redirects_count}</span><span class="pipe-tab-sub">301 redirects from winnerwellstove.nl</span></div>
        </div>
        <div class="legal-prose">
          <p>Ready to upload: <code>dist/winnerwell-ff-theme.zip</code>, <code>shopify-import/winnerwell_products_shopify.csv</code>, and <code>shopify-import/winnerwell_redirects_shopify.csv</code>.</p>
        </div>
      </section>`;
  };

  const render = () => {
    if (!state.catalog) return;
    renderShell();
    const raw = (location.hash || '#/').replace(/^#/, '');
    const [path, query] = raw.split('?');
    const params = new URLSearchParams(query || '');
    if (params.get('pipe')) state.filters.pipe = params.get('pipe');
    const app = qs('#app');
    if (path === '/' || path === '') app.innerHTML = renderHome();
    else if (path === '/shop') app.innerHTML = renderCollection();
    else if (path.startsWith('/collection/')) {
      state.filters.collection = path.replace('/collection/', '');
      app.innerHTML = renderCollection();
    } else if (path.startsWith('/product/')) app.innerHTML = renderProduct(path.replace('/product/', ''));
    else if (path === '/guides') app.innerHTML = renderGuides();
    else if (path === '/stockists') app.innerHTML = renderStockists();
    else if (path === '/contact') app.innerHTML = renderContact();
    else if (path.startsWith('/legal/')) app.innerHTML = renderLegal(path.replace('/legal/', ''));
    else if (path === '/migration-audit') app.innerHTML = renderAudit();
    else app.innerHTML = renderHome();
    renderCart();
  };

  // Events
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-all]')) closeAll();

    const qa = e.target.closest('[data-quick-add]');
    if (qa) {
      e.preventDefault();
      e.stopPropagation();
      addToCart(qa.dataset.quickAdd, 1);
      return;
    }
    const qb = e.target.closest('[data-qty-sku]');
    if (qb) {
      updateCartQty(qb.dataset.qtySku, Number(qb.dataset.qtyVal));
      return;
    }
    const cb = e.target.closest('[data-filter-col]');
    if (cb) {
      state.filters.collection = cb.dataset.filterCol;
      render();
      return;
    }
    const pb = e.target.closest('[data-pipe-select]');
    if (pb) {
      state.activePipeTab = pb.dataset.pipeSelect;
      pb.closest('[data-pipe-section]').outerHTML = pipeSectionHTML();
      return;
    }
    const ab = e.target.closest('[data-acc-btn]');
    if (ab) {
      const it = ab.closest('.accordion-item');
      ab.setAttribute('aria-expanded', String(it.classList.toggle('is-open')));
      return;
    }
    const th = e.target.closest('[data-thumb-src]');
    if (th) {
      qs('#pdpMainImg').src = th.dataset.thumbSrc;
      qsa('.pdp-thumb').forEach((b) => b.classList.toggle('is-active', b === th));
      return;
    }
    const gb = e.target.closest('[data-open-guide]');
    if (gb) {
      const g = GUIDES.find((x) => x.id === gb.dataset.openGuide);
      if (g) {
        qs('#readerMeta').textContent = `${g.cat[state.lang]} · ${g.date}`;
        qs('#readerBody').innerHTML = `<img src="${g.img}" alt="" style="width:100%;aspect-ratio:16/9;object-fit:cover;margin-bottom:20px;"><h2 style="margin:0 0 14px;font-size:24px;font-weight:600;color:var(--ink);">${esc(g.title[state.lang])}</h2>${g.body[state.lang]}`;
        openOverlayEl('#readerModal');
      }
      return;
    }
    const sc = e.target.closest('[data-stockist-country]');
    if (sc) {
      state.stockistCountry = sc.dataset.stockistCountry;
      render();
      return;
    }
    const ss = e.target.closest('[data-stockist-service]');
    if (ss) {
      state.stockistService = ss.dataset.stockistService;
      render();
      return;
    }
    if (e.target.closest('#resetFiltersBtn')) {
      state.filters = { collection: 'all', pipe: 'all', includeDrafts: false, sort: 'featured' };
      render();
    } else if (e.target.closest('#pdpQtyDec')) {
      const el = qs('#pdpQtyVal');
      el.textContent = Math.max(1, Number(el.textContent) - 1);
    } else if (e.target.closest('#pdpQtyInc')) {
      const el = qs('#pdpQtyVal');
      el.textContent = Number(el.textContent) + 1;
    } else if (e.target.closest('#pdpAddBtn')) {
      addToCart(e.target.closest('#pdpAddBtn').dataset.sku, Number(qs('#pdpQtyVal')?.textContent) || 1);
    } else if (e.target.closest('#checkoutBtn')) {
      const { count, total } = cartTotals();
      if (count) showToast(t('checkoutToast').replace('{n}', count).replace('{t}', fmtEUR(total)));
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-lang-select]')) {
      state.lang = e.target.value;
      render();
    } else if (e.target.id === 'pipeFilterSelect') {
      state.filters.pipe = e.target.value;
      render();
    } else if (e.target.id === 'sortSelect') {
      state.filters.sort = e.target.value;
      render();
    } else if (e.target.id === 'draftToggle') {
      state.filters.includeDrafts = e.target.checked;
      render();
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'contactForm') {
      e.preventDefault();
      qs('#contactFormStatus').innerHTML = `<div class="form-status">${state.lang === 'nl' ? 'Bedankt — bericht lokaal gevalideerd.' : 'Thank you — message validated.'}</div>`;
      e.target.reset();
    } else if (e.target.id === 'newsletterForm') {
      e.preventDefault();
      showToast(t('newsletterDone'));
      e.target.reset();
    }
  });

  const runSearch = (q) => {
    const term = q.trim().toLowerCase();
    const list = state.catalog.products
      .filter((p) => (!term ? p.in_stock : p.title.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term) || (p.pipe_code || '').toLowerCase().includes(term)))
      .slice(0, 12);
    qs('#searchResults').innerHTML = list.length
      ? list
          .map(
            (p) => `
          <a href="#/product/${encodeURIComponent(p.handle)}" class="search-row" data-close-all>
            ${p.image_main ? `<img src="${esc(p.image_main)}" alt="">` : blueprintHTML(p.sku, true)}
            <div><div style="font-size:13px;font-weight:600;">${esc(p.title)}</div><div style="font-size:11px;color:var(--muted);">SKU ${esc(p.sku)}${p.pipe_code ? ` · ${esc(p.pipe_code)}` : ''}</div></div>
            <span class="price">${fmtEUR(p.price)}</span>
          </a>`
          )
          .join('')
      : `<div style="padding:28px;text-align:center;color:var(--muted);">${esc(t('noResults'))}</div>`;
  };

  qs('#searchToggle').addEventListener('click', () => {
    openOverlayEl('#searchModal');
    runSearch(qs('#searchInput').value);
    setTimeout(() => qs('#searchInput').focus(), 40);
  });
  qs('#searchInput').addEventListener('input', (e) => runSearch(e.target.value));
  qs('#cartToggle').addEventListener('click', () => openOverlayEl('#cartDrawer'));
  qs('#menuToggle').addEventListener('click', () => {
    const d = qs('#menuDrawer');
    const open = d.classList.toggle('is-open');
    qs('#menuToggle').setAttribute('aria-expanded', String(open));
    qs('#menuToggle').textContent = open ? t('close') : t('menu');
    document.body.classList.toggle('scroll-locked', open);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
  window.addEventListener('hashchange', () => {
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  fetch('./data/catalog.json')
    .then((r) => r.json())
    .then((data) => {
      state.catalog = data;
      render();
    })
    .catch((err) => {
      qs('#app').innerHTML = `<div class="page-section"><div class="empty-state">Error: ${esc(err.message)}</div></div>`;
    });
})();
