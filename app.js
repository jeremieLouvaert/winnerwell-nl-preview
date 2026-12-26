/* ==========================================================================
   Winnerwell® — 1:1 FF Shop (Réduce®) Interactive Storefront
   Full-Width Warm Putty Canvas (#EAE9E5) · 4 Languages: NL / FR / EN / DE
   ========================================================================== */
(() => {
  const FREE_SHIPPING_EUR = 150;
  const SUPPORTED_LANGS = ['nl', 'fr', 'en', 'de'];
  const LANG_LABELS = { nl: 'Nederlands', fr: 'Français', en: 'English', de: 'Deutsch' };
  const NUMBER_LOCALES = { nl: 'nl-NL', fr: 'fr-BE', en: 'en-GB', de: 'de-DE' };

  const ENTITY = {
    name: 'CanvasCamp BV',
    address: 'Legen Heirweg 23 E, 9890 Gavere, Belgium',
    addressByLang: {
      nl: 'Legen Heirweg 23 E, 9890 Gavere, België',
      fr: 'Legen Heirweg 23 E, 9890 Gavere, Belgique',
      en: 'Legen Heirweg 23 E, 9890 Gavere, Belgium',
      de: 'Legen Heirweg 23 E, 9890 Gavere, Belgien',
    },
    vat: 'BE 0822.182.688',
    email: 'info@canvascamp.com',
    phone: '+32 9 352 01 01',
  };

  const COLLECTION_TITLES = {
    houtkachels: {
      nl: 'Houtkachels & Tentkachels',
      fr: 'Poêles à bois & de tente',
      en: 'Wood & Tent Stoves',
      de: 'Holz- & Zeltöfen',
    },
    'pijpen-warmtebescherming': {
      nl: 'Pijpen & Hittebescherming',
      fr: 'Conduits & Protection thermique',
      en: 'Flue Pipes & Heat Protection',
      de: 'Ofenrohre & Hitzeschutz',
    },
    'koken-bbq-vuurschalen': {
      nl: 'Koken, BBQ & Vuurschalen',
      fr: 'Cuisine, BBQ & Braseros',
      en: 'Cooking, BBQ & Firepits',
      de: 'Kochen, BBQ & Feuerschalen',
    },
    'tassen-matten-flashing': {
      nl: 'Tassen, Matten & Flashing',
      fr: 'Sacs, Tapis & Flashing',
      en: 'Bags, Mats & Flashing',
      de: 'Taschen, Matten & Flashing',
    },
    'reserveonderdelen-glas': {
      nl: 'Reserveonderdelen & Glas',
      fr: 'Pièces détachées & Vitres',
      en: 'Spare Parts & Glass',
      de: 'Ersatzteile & Glas',
    },
    'accessoires-onderhoud': {
      nl: 'Accessoires & Onderhoud',
      fr: 'Accessoires & Entretien',
      en: 'Accessories & Care',
      de: 'Zubehör & Pflege',
    },
  };

  const COLLECTION_CHIPS = {
    houtkachels: { nl: 'Kachels', fr: 'Poêles', en: 'Stoves', de: 'Öfen' },
    'pijpen-warmtebescherming': { nl: 'Pijpen', fr: 'Conduits', en: 'Flue Pipes', de: 'Ofenrohre' },
    'koken-bbq-vuurschalen': { nl: 'Koken & BBQ', fr: 'Cuisine & BBQ', en: 'Cooking & BBQ', de: 'Kochen & BBQ' },
    'tassen-matten-flashing': { nl: 'Tassen & Flashing', fr: 'Sacs & Flashing', en: 'Bags & Flashing', de: 'Taschen & Flashing' },
    'reserveonderdelen-glas': { nl: 'Reserveonderdelen', fr: 'Pièces & Vitres', en: 'Spare Parts', de: 'Ersatzteile' },
    'accessoires-onderhoud': { nl: 'Accessoires', fr: 'Accessoires', en: 'Accessories', de: 'Zubehör' },
  };

  const ARROW_SVG = `<span class="circle-arrow" aria-hidden="true"><svg viewBox="0 0 12 12"><line x1="2" y1="6" x2="10" y2="6"/><polyline points="6.5,2.5 10,6 6.5,9.5"/></svg></span>`;

  const I18N = {
    nl: {
      menu: 'Menu',
      close: 'Sluiten',
      bag: 'Bag',
      skipToContent: 'Ga naar inhoud',
      marquee: 'Gratis verzending vanaf €150 in de Benelux — Officiële Winnerwell dealer door CanvasCamp BV',
      tagline: 'Precisie houtkachels\nvoor tijdloos buitenleven.',
      catAll: 'Alles bekijken',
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
      shipping: 'Levering & Verzending',
      guides: 'Gidsen',
      finder: 'Kachel & Pijp Kiezer',
      decisionPack: 'Beslisnota 29/12',
      addKit: 'Voeg complete set toe',
      kitAddedToast: '{n} artikelen uit de set toegevoegd aan bag',
      gallery: 'Galerij',
      gallerySub: 'Stills & Film',
      galleryMotionTitle: 'Beeld & Film Slot (klaar voor MP4/WebM)',
      galleryMotionDesc: 'Plaats hier een korte, geluidloze lifestyle-loop (bijv. 6–8 s vuurgloed of bewegend gras).',
      stockists: 'Dealers',
      contact: 'Contact',
      collectionsHeading: 'Collecties',
      serviceHeading: 'Service & Netwerk',
      shop: 'Shop',
      addToBag: 'In winkelwagen',
      addedToast: 'Toegevoegd aan bag',
      emptyCart: 'Je bag is momenteel leeg.',
      subtotal: 'Subtotaal',
      checkout: 'Ga door naar kassa',
      remove: 'Verwijder',
      vatNote: 'Incl. BTW · Verzendkosten berekend bij kassa',
      vatShort: 'Incl. BTW',
      noteLabel: 'Bestelnotitie (optioneel)',
      notePlaceholder: 'Bijv. gewenste leverdatum of B2B referentie',
      shipUnlocked: 'Gratis verzending binnen de Benelux geactiveerd.',
      shipRemaining: 'Nog {amt} voor gratis verzending.',
      searchPlaceholder: 'Zoek op naam, SKU of pijpdiameter (bijv. 910234, 63mm)...',
      soldOut: 'Uitverkocht (Draft)',
      noResults: 'Geen producten gevonden voor deze filters.',
      clearFilters: 'Wis filters',
      all: 'Alles',
      allPipes: 'Alle pijpmaten',
      activeOnly: 'Op voorraad (53)',
      showDrafts: 'Inclusief draft (160)',
      sortFeatured: 'Aanbevolen',
      sortPriceAsc: 'Prijs: laag → hoog',
      sortPriceDesc: 'Prijs: hoog → laag',
      sortName: 'Naam: A–Z',
      pipeTitle: 'Pijpdiameter & compatibiliteit',
      inStockComponents: 'Direct leverbare onderdelen',
      sizesInSeries: 'Maten in deze serie',
      pairWith: 'Combineer met',
      pipeLabel: 'Pijpdiameter',
      materialLabel: 'Materiaal',
      weightLabel: 'Gewicht',
      stockLabel: 'Voorraad',
      universal: 'Universeel',
      inStockCount: '{n} op voorraad',
      draftZero: 'Draft (0)',
      specs: 'Specificaties',
      pipeGuide: 'Pijpdiameter & maatgids',
      delivery: 'Levering & retourneren',
      deliveryBody: 'Gratis verzending in de Benelux vanaf €150. 14 dagen wettelijk herroepingsrecht via CanvasCamp BV.',
      checkoutToast: 'Shopify Checkout gekoppeld bij theme upload — {n} item(s), {t}',
      viewAll: 'Bekijk alles',
      newBadge: 'Nieuw',
      draftBadge: 'Draft',
      contactIntro: 'Vragen over pijpdiameters, voorraad of B2B-bestellingen? Neem rechtstreeks contact op met ons team in Gavere.',
      addrLabel: 'Adres',
      vatLabel: 'BTW / KBO',
      emailLabel: 'E-mail',
      phoneLabel: 'Telefoon',
      nameLabel: 'Naam',
      msgLabel: 'Bericht',
      sendBtn: 'Verstuur bericht →',
      msgSent: 'Bedankt — bericht lokaal gevalideerd.',
      legalFallbackNote: 'De officiële juridische tekst is momenteel beschikbaar in het Nederlands (leidend volgens artikel 18).',
      returnsHtml: '<h3>Herroepingsrecht &amp; Retourneren (14 dagen)</h3><p>Consumenten kunnen binnen <strong>14 dagen</strong> na fysieke ontvangst zonder opgave van redenen de overeenkomst herroepen via <strong>CanvasCamp BV, Legen Heirweg 23 E, 9890 Gavere, België</strong>, <a href="mailto:info@canvascamp.com">info@canvascamp.com</a> of +32 9 352 01 01. Terugbetaling volgt binnen 14 dagen via hetzelfde betaalmiddel. De verzendkosten voor retournering zijn voor eigen rekening.</p><h4>Modelformulier voor herroeping</h4><p><em>(Alleen invullen en terugzenden als u de overeenkomst wilt herroepen.)</em></p><ul><li><strong>Aan:</strong> CanvasCamp BV, Legen Heirweg 23 E, 9890 Gavere, België — info@canvascamp.com</li><li>Ik/Wij* deel/delen* u hierbij mede dat ik/wij* onze overeenkomst betreffende de verkoop van de volgende goederen herroep/herroepen*: _______________</li><li>Besteld op* / Ontvangen op*: _______________</li><li>Naam/Namen consument(en): _______________</li><li>Adres consument(en): _______________</li><li>Handtekening (alleen op papier): _______________</li></ul><p><small>(*) Doorhalen wat niet van toepassing is.</small></p>',
      shippingHtml: '<div style="padding:12px 16px;background:var(--surface);margin-bottom:22px;font-size:12.5px;"><strong>Concept voor afstemming (29/12):</strong> definitieve verzenddrempels (oude site €75 NL / €100 BE vs. Benelux €150) worden na Kerstmis bevestigd.</div><h3>Levering &amp; verzendkosten</h3><p>Bestellingen worden van <strong>maandag t/m vrijdag</strong> verwerkt en verzonden met <strong>Track &amp; Trace</strong> (doorgaans volgende werkdag in NL via PostNL, niet op zaterdag).</p><ul><li><strong>Huidige winkelwagen-drempel (preview):</strong> gratis verzending vanaf €150 binnen de Benelux.</li><li><strong>Oude winnerwellstove.nl tarieven (ter referentie):</strong> NL gratis boven €75 (anders €4,95) · BE gratis boven €100 (anders €7,95).</li></ul><h3>Betaalmethoden</h3><ul><li><strong>Nederland:</strong> iDEAL, creditcard, vooraf overmaken (SEPA)</li><li><strong>België:</strong> Bancontact, creditcard, vooraf overmaken (SEPA)</li><li><strong>IBAN CanvasCamp BV:</strong> BE10 0016 0186 8104</li></ul>',
      productNotFound: 'Product niet gevonden',
      filterBtn: 'Filter',
      home: 'Home',
      auditSubtitleActive: '{a} actief · {d} draft ({j} junk uitgesloten)',
      auditSubtitlePrice: 'SKU 910235 gesynchroniseerd ({n} CC-prijzen gelijkgetrokken)',
      auditSubtitleRedir: '301 redirects vanaf winnerwellstove.nl',
    },
    fr: {
      menu: 'Menu',
      close: 'Fermer',
      bag: 'Panier',
      skipToContent: 'Aller au contenu',
      marquee: 'Livraison gratuite dès 150 € au Benelux — Revendeur officiel Winnerwell géré par CanvasCamp BV',
      tagline: 'Poêles à bois de précision\npour un plein air intemporel.',
      catAll: 'Tout voir',
      catStoves: 'Poêles à bois',
      catPipes: 'Conduits & Protection',
      catCooking: 'Cuisine & Braseros',
      statement: 'Winnerwell est une collection soigneusement sélectionnée de poêles portables en inox 304 et titane, où chaleur, savoir-faire et design intemporel se rencontrent pour chaque saison en plein air.',
      spotlightLabel: 'Nomad View & Flue System',
      spotlightCopy: 'Conçu en acier inoxydable AISI 304 avec vitre céramique haute température. Modulable avec fours, réservoirs d’eau, protections triple paroi et conduits adaptés en Ø 53, 63 et 89 mm.',
      spotlightBtn: 'Découvrir',
      aboutCopy: 'Winnerwell® Benelux est géré par CanvasCamp BV à Gavere, Belgique. Chaque poêle et accessoire est sélectionné pour sa durabilité, sa disponibilité réelle et sa compatibilité technique claire.',
      aboutBtn: 'À propos & Contact',
      newsletterLabel: 'Inscrivez-vous à la newsletter et recevez 10 % de remise de bienvenue.',
      newsletterPlaceholder: 'Votre adresse e-mail',
      newsletterBtn: 'S’inscrire',
      newsletterDone: 'Inscrit — merci ! Message de bienvenue envoyé.',
      terms: 'Conditions générales',
      privacy: 'Politique de confidentialité',
      returns: 'Retours & Rétractation',
      shipping: 'Livraison & Frais de port',
      guides: 'Guides',
      finder: 'Configurateur',
      decisionPack: 'Note décision 29/12',
      addKit: 'Ajouter le kit complet',
      kitAddedToast: '{n} articles du kit ajoutés au panier',
      gallery: 'Galerie',
      gallerySub: 'Photos & Vidéos',
      galleryMotionTitle: 'Emplacement Vidéo (prêt pour MP4/WebM)',
      galleryMotionDesc: 'Déposez ici une courte boucle muette (ex. 6–8 s de flammes ou d’ambiance de camp).',
      stockists: 'Revendeurs',
      contact: 'Contact',
      collectionsHeading: 'Collections',
      serviceHeading: 'Service & Réseau',
      shop: 'Boutique',
      addToBag: 'Ajouter au panier',
      addedToast: 'Ajouté au panier',
      emptyCart: 'Votre panier est actuellement vide.',
      subtotal: 'Sous-total',
      checkout: 'Passer à la caisse',
      remove: 'Retirer',
      vatNote: 'TVA incl. · Frais de port calculés à la caisse',
      vatShort: 'TVA incl.',
      noteLabel: 'Note de commande (optionnel)',
      notePlaceholder: 'Ex. date souhaitée ou référence B2B',
      shipUnlocked: 'Livraison gratuite au Benelux activée.',
      shipRemaining: 'Encore {amt} pour la livraison gratuite.',
      searchPlaceholder: 'Rechercher par nom, SKU ou diamètre (ex. 910234, 63mm)...',
      soldOut: 'Épuisé (Brouillon)',
      noResults: 'Aucun produit ne correspond à ces filtres.',
      clearFilters: 'Effacer les filtres',
      all: 'Tout',
      allPipes: 'Tous diamètres',
      activeOnly: 'En stock (53)',
      showDrafts: 'Inclure brouillons (160)',
      sortFeatured: 'Sélection',
      sortPriceAsc: 'Prix : croissant',
      sortPriceDesc: 'Prix : décroissant',
      sortName: 'Nom : A–Z',
      pipeTitle: 'Diamètre du conduit & compatibilité',
      inStockComponents: 'Composants en stock',
      sizesInSeries: 'Tailles disponibles dans cette série',
      pairWith: 'Associer avec',
      pipeLabel: 'Diamètre',
      materialLabel: 'Matériau',
      weightLabel: 'Poids',
      stockLabel: 'Stock',
      universal: 'Universel',
      inStockCount: '{n} en stock',
      draftZero: 'Brouillon (0)',
      specs: 'Spécifications',
      pipeGuide: 'Guide des diamètres & compatibilité',
      delivery: 'Livraison & retours',
      deliveryBody: 'Livraison gratuite au Benelux dès 150 €. Droit légal de rétractation de 14 jours via CanvasCamp BV.',
      checkoutToast: 'Paiement Shopify connecté à l’import du thème — {n} article(s), {t}',
      viewAll: 'Tout voir',
      newBadge: 'Nouveau',
      draftBadge: 'Brouillon',
      contactIntro: 'Questions sur les diamètres, le stock ou les commandes B2B ? Contactez directement notre équipe à Gavere.',
      addrLabel: 'Adresse',
      vatLabel: 'TVA / BCE',
      emailLabel: 'E-mail',
      phoneLabel: 'Téléphone',
      nameLabel: 'Nom',
      msgLabel: 'Message',
      sendBtn: 'Envoyer →',
      msgSent: 'Merci — message validé localement.',
      legalFallbackNote: 'Le texte juridique officiel est actuellement disponible en néerlandais (la version néerlandaise prévaut selon l’article 18).',
      returnsHtml: '<h3>Droit de rétractation &amp; Retours (14 jours)</h3><p>Les consommateurs peuvent se rétracter dans un délai de <strong>14 jours</strong> après réception sans motif via <strong>CanvasCamp BV, Legen Heirweg 23 E, 9890 Gavere, Belgique</strong>, <a href="mailto:info@canvascamp.com">info@canvascamp.com</a> ou +32 9 352 01 01. Les frais de retour sont à la charge du client.</p><h4>Modèle de formulaire de rétractation</h4><ul><li><strong>À l’attention de :</strong> CanvasCamp BV, Legen Heirweg 23 E, 9890 Gavere, Belgique — info@canvascamp.com</li><li>Je/Nous* notifie/notifions* ma/notre* rétractation du contrat portant sur la vente du bien suivant : _______________</li><li>Commandé le* / Reçu le* : _______________</li><li>Nom et adresse du consommateur : _______________</li></ul>',
      shippingHtml: '<div style="padding:12px 16px;background:var(--surface);margin-bottom:22px;font-size:12.5px;"><strong>Projet à confirmer (29/12) :</strong> les seuils définitifs de livraison gratuite seront validés après Noël.</div><h3>Livraison &amp; frais de port</h3><p>Expédition du <strong>lundi au vendredi</strong> avec suivi <strong>Track &amp; Trace</strong>.</p><ul><li><strong>Seuil actuel (aperçu) :</strong> livraison gratuite dès 150 € au Benelux.</li><li><strong>Anciens tarifs winnerwellstove.nl (référence) :</strong> NL gratuit &gt; 75 € (4,95 €) · BE gratuit &gt; 100 € (7,95 €).</li></ul><h3>Paiements</h3><ul><li>Bancontact, iDEAL, carte bancaire, virement SEPA (IBAN : BE10 0016 0186 8104)</li></ul>',
      productNotFound: 'Produit introuvable',
      filterBtn: 'Filtrer',
      home: 'Accueil',
      auditSubtitleActive: '{a} actifs · {d} brouillons ({j} lignes exclues)',
      auditSubtitlePrice: 'SKU 910235 synchronisé ({n} prix CC alignés)',
      auditSubtitleRedir: 'Redirections 301 depuis winnerwellstove.nl',
    },
    en: {
      menu: 'Menu',
      close: 'Close',
      bag: 'Bag',
      skipToContent: 'Skip to content',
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
      shipping: 'Delivery & Shipping',
      guides: 'Guides',
      finder: 'Stove & Flue Finder',
      decisionPack: 'Decision Pack 29/12',
      addKit: 'Add complete kit',
      kitAddedToast: '{n} kit items added to bag',
      gallery: 'Gallery',
      gallerySub: 'Stills & Motion',
      galleryMotionTitle: 'Motion Slot (ready for MP4/WebM)',
      galleryMotionDesc: 'Drop in a silent looping clip (e.g. 6–8 s meadow wind or subtle flame glow behind ceramic glass).',
      stockists: 'Stockists',
      contact: 'Contact',
      collectionsHeading: 'Collections',
      serviceHeading: 'Support & Network',
      shop: 'Shop',
      addToBag: 'Add to bag',
      addedToast: 'Added to bag',
      emptyCart: 'Your bag is currently empty.',
      subtotal: 'Subtotal',
      checkout: 'Proceed to checkout',
      remove: 'Remove',
      vatNote: 'Incl. VAT · Shipping calculated at checkout',
      vatShort: 'Incl. VAT',
      noteLabel: 'Order note (optional)',
      notePlaceholder: 'E.g. delivery instructions or B2B reference',
      shipUnlocked: 'Free Benelux shipping unlocked.',
      shipRemaining: '{amt} away from free shipping.',
      searchPlaceholder: 'Search by name, SKU, or pipe diameter (e.g. 910234, 63mm)...',
      soldOut: 'Sold out (Draft)',
      noResults: 'No products match the selected filters.',
      clearFilters: 'Clear filters',
      all: 'All',
      allPipes: 'All pipe sizes',
      activeOnly: 'In stock (53)',
      showDrafts: 'Include drafts (160)',
      sortFeatured: 'Featured',
      sortPriceAsc: 'Price: low → high',
      sortPriceDesc: 'Price: high → low',
      sortName: 'Name: A–Z',
      pipeTitle: 'Pipe diameter & compatibility',
      inStockComponents: 'In-stock components',
      sizesInSeries: 'Available sizes in this series',
      pairWith: 'Pair with',
      pipeLabel: 'Pipe diameter',
      materialLabel: 'Material',
      weightLabel: 'Weight',
      stockLabel: 'Availability',
      universal: 'Universal',
      inStockCount: '{n} in stock',
      draftZero: 'Draft (0)',
      specs: 'Specifications',
      pipeGuide: 'Pipe diameter & fit guide',
      delivery: 'Delivery & returns',
      deliveryBody: 'Free Benelux shipping over €150. 14-day statutory right of withdrawal via CanvasCamp BV.',
      checkoutToast: 'Shopify Checkout connects on theme upload — {n} item(s), {t}',
      viewAll: 'View all',
      newBadge: 'New',
      draftBadge: 'Draft',
      contactIntro: 'Questions about pipe diameters, stock, or B2B orders? Reach our team in Gavere directly.',
      addrLabel: 'Address',
      vatLabel: 'VAT / Reg.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      nameLabel: 'Name',
      msgLabel: 'Message',
      sendBtn: 'Send message →',
      msgSent: 'Thank you — message validated locally.',
      legalFallbackNote: 'The official legal text is currently provided in Dutch (the Dutch version prevails under Article 18).',
      returnsHtml: '<h3>Right of Withdrawal &amp; Returns (14 days)</h3><p>Consumers may withdraw within <strong>14 days</strong> of delivery without giving a reason via <strong>CanvasCamp BV, Legen Heirweg 23 E, 9890 Gavere, Belgium</strong>, <a href="mailto:info@canvascamp.com">info@canvascamp.com</a> or +32 9 352 01 01. Return shipping costs are borne by the buyer.</p><h4>Model Withdrawal Form</h4><ul><li><strong>To:</strong> CanvasCamp BV, Legen Heirweg 23 E, 9890 Gavere, Belgium — info@canvascamp.com</li><li>I/We* hereby give notice that I/We* withdraw from my/our* contract of sale for the following goods: _______________</li><li>Ordered on* / Received on*: _______________</li><li>Name &amp; address of consumer(s): _______________</li></ul>',
      shippingHtml: '<div style="padding:12px 16px;background:var(--surface);margin-bottom:22px;font-size:12.5px;"><strong>Draft for review (29/12):</strong> final shipping thresholds (legacy €75 NL / €100 BE vs. €150 Benelux) will be confirmed after Christmas.</div><h3>Delivery &amp; shipping costs</h3><p>Orders ship <strong>Monday–Friday</strong> with <strong>Track &amp; Trace</strong>.</p><ul><li><strong>Current preview threshold:</strong> free Benelux shipping over €150.</li><li><strong>Legacy winnerwellstove.nl rates (reference):</strong> NL free over €75 (€4.95 below) · BE free over €100 (€7.95 below).</li></ul><h3>Payment methods</h3><ul><li>iDEAL (NL), Bancontact (BE), credit card, SEPA bank transfer (IBAN: BE10 0016 0186 8104)</li></ul>',
      productNotFound: 'Product not found',
      filterBtn: 'Filter',
      home: 'Home',
      auditSubtitleActive: '{a} active · {d} draft ({j} junk excluded)',
      auditSubtitlePrice: 'SKU 910235 synced ({n} CC prices matched)',
      auditSubtitleRedir: '301 redirects from winnerwellstove.nl',
    },
    de: {
      menu: 'Menü',
      close: 'Schließen',
      bag: 'Warenkorb',
      skipToContent: 'Zum Inhalt springen',
      marquee: 'Kostenloser Versand ab 150 € in Benelux — Offizieller Winnerwell-Händler, betrieben von CanvasCamp BV',
      tagline: 'Präzise Holzöfen\nfür zeitloses Draußensein.',
      catAll: 'Alle ansehen',
      catStoves: 'Holzöfen',
      catPipes: 'Ofenrohre & Hitzeschutz',
      catCooking: 'Kochen & Feuerschalen',
      statement: 'Winnerwell ist eine sorgfältig kuratierte Kollektion tragbarer Holzöfen aus 304 Edelstahl und Titan — geschaffen für Wärme, Langlebigkeit und zeitloses Design zu jeder Jahreszeit im Freien.',
      spotlightLabel: 'Nomad View & Flue System',
      spotlightCopy: 'Gefertigt aus robustem AISI 304 Edelstahl mit hitzebeständigem Keramik-Sichtglas. Modular erweiterbar mit Backöfen, Wassertanks, Dreifachwand-Hitzeschutz und passenden Rohren in Ø 53, 63 und 89 mm.',
      spotlightBtn: 'Jetzt kaufen',
      aboutCopy: 'Winnerwell® Benelux wird von CanvasCamp BV in Gavere, Belgien betrieben. Jeder Ofen und jedes Zubehörteil wird nach Langlebigkeit, transparenter Verfügbarkeit und klarer Kompatibilität ausgewählt.',
      aboutBtn: 'Über uns & Kontakt',
      newsletterLabel: 'Melde dich für unseren Newsletter an und erhalte 10 % Willkommensrabatt.',
      newsletterPlaceholder: 'Deine E-Mail-Adresse',
      newsletterBtn: 'Anmelden',
      newsletterDone: 'Angemeldet — vielen Dank!',
      terms: 'AGB',
      privacy: 'Datenschutzerklärung',
      returns: 'Widerruf & Rückgabe',
      shipping: 'Lieferung & Versand',
      guides: 'Ratgeber',
      finder: 'Ofen- & Rohrfindersystem',
      decisionPack: 'Entscheidungsvorlage',
      addKit: 'Komplettset hinzufügen',
      kitAddedToast: '{n} Set-Artikel zum Warenkorb hinzugefügt',
      gallery: 'Galerie',
      gallerySub: 'Fotos & Filme',
      galleryMotionTitle: 'Video-Slot (bereit für MP4/WebM)',
      galleryMotionDesc: 'Füge hier einen lautlosen Loop ein (z. B. 6–8 s Flammenspiel oder Lagerstimmung).',
      stockists: 'Händler',
      contact: 'Kontakt',
      collectionsHeading: 'Kollektionen',
      serviceHeading: 'Service & Netzwerk',
      shop: 'Shop',
      addToBag: 'In den Warenkorb',
      addedToast: 'Zum Warenkorb hinzugefügt',
      emptyCart: 'Dein Warenkorb ist derzeit leer.',
      subtotal: 'Zwischensumme',
      checkout: 'Zur Kasse',
      remove: 'Entfernen',
      vatNote: 'Inkl. MwSt. · Versandkosten an der Kasse',
      vatShort: 'Inkl. MwSt.',
      noteLabel: 'Bestellnotiz (optional)',
      notePlaceholder: 'Z. B. Lieferhinweis oder B2B-Referenz',
      shipUnlocked: 'Kostenloser Versand in Benelux aktiviert.',
      shipRemaining: 'Noch {amt} bis zum kostenlosen Versand.',
      searchPlaceholder: 'Nach Name, SKU oder Durchmesser suchen (z. B. 910234, 63mm)...',
      soldOut: 'Ausverkauft (Entwurf)',
      noResults: 'Keine Produkte für diese Filter gefunden.',
      clearFilters: 'Filter zurücksetzen',
      all: 'Alle',
      allPipes: 'Alle Rohrmaße',
      activeOnly: 'Auf Lager (53)',
      showDrafts: 'Inkl. Entwürfe (160)',
      sortFeatured: 'Empfohlen',
      sortPriceAsc: 'Preis: aufsteigend',
      sortPriceDesc: 'Preis: absteigend',
      sortName: 'Name: A–Z',
      pipeTitle: 'Rohrdurchmesser & Kompatibilität',
      inStockComponents: 'Sofort lieferbare Teile',
      sizesInSeries: 'Verfügbare Größen dieser Serie',
      pairWith: 'Passend dazu',
      pipeLabel: 'Rohrdurchmesser',
      materialLabel: 'Material',
      weightLabel: 'Gewicht',
      stockLabel: 'Bestand',
      universal: 'Universell',
      inStockCount: '{n} auf Lager',
      draftZero: 'Entwurf (0)',
      specs: 'Spezifikationen',
      pipeGuide: 'Rohrdurchmesser & Passform',
      delivery: 'Lieferung & Rückgabe',
      deliveryBody: 'Kostenloser Versand in Benelux ab 150 €. 14 Tage gesetzliches Widerrufsrecht über CanvasCamp BV.',
      checkoutToast: 'Shopify-Checkout wird beim Theme-Upload verbunden — {n} Artikel, {t}',
      viewAll: 'Alle ansehen',
      newBadge: 'Neu',
      draftBadge: 'Entwurf',
      contactIntro: 'Fragen zu Rohrdurchmessern, Lagerbestand oder B2B-Bestellungen? Kontaktiere unser Team in Gavere direkt.',
      addrLabel: 'Adresse',
      vatLabel: 'USt-IdNr.',
      emailLabel: 'E-Mail',
      phoneLabel: 'Telefon',
      nameLabel: 'Name',
      msgLabel: 'Nachricht',
      sendBtn: 'Nachricht senden →',
      msgSent: 'Vielen Dank — Nachricht lokal validiert.',
      legalFallbackNote: 'Der rechtsverbindliche Originaltext ist derzeit auf Niederländisch hinterlegt (maßgeblich gemäß Artikel 18).',
      returnsHtml: '<h3>Widerrufsrecht &amp; Rückgabe (14 Tage)</h3><p>Verbraucher können innerhalb von <strong>14 Tagen</strong> nach Erhalt ohne Angabe von Gründen per E-Mail an <a href="mailto:info@canvascamp.com">info@canvascamp.com</a>, telefonisch unter +32 9 352 01 01 oder schriftlich an <strong>CanvasCamp BV, Legen Heirweg 23 E, 9890 Gavere, Belgien</strong> widerrufen. Rücksendekosten trägt der Käufer.</p><h4>Muster-Widerrufsformular</h4><ul><li><strong>An:</strong> CanvasCamp BV, Legen Heirweg 23 E, 9890 Gavere, Belgien — info@canvascamp.com</li><li>Hiermit widerrufe(n) ich/wir* den abgeschlossenen Vertrag über den Kauf der folgenden Waren: _______________</li><li>Bestellt am* / Erhalten am*: _______________</li><li>Name &amp; Anschrift des/der Verbraucher(s): _______________</li></ul>',
      shippingHtml: '<div style="padding:12px 16px;background:var(--surface);margin-bottom:22px;font-size:12.5px;"><strong>Entwurf zur Abstimmung (29/12):</strong> endgültige Versandgrenzen werden nach Weihnachten bestätigt.</div><h3>Lieferung &amp; Versandkosten</h3><p>Versand von <strong>Montag bis Freitag</strong> mit <strong>Track &amp; Trace</strong>.</p><ul><li><strong>Aktuelle Vorschau-Schwelle:</strong> kostenloser Benelux-Versand ab 150 €.</li><li><strong>Bisherige winnerwellstove.nl-Tarife (Referenz):</strong> NL frei ab 75 € (4,95 €) · BE frei ab 100 € (7,95 €).</li></ul><h3>Zahlungsarten</h3><ul><li>iDEAL (NL), Bancontact (BE), Kreditkarte, SEPA-Überweisung (IBAN: BE10 0016 0186 8104)</li></ul>',
      productNotFound: 'Produkt nicht gefunden',
      filterBtn: 'Filtern',
      home: 'Start',
      auditSubtitleActive: '{a} aktiv · {d} Entwürfe ({j} ausgeschlossen)',
      auditSubtitlePrice: 'SKU 910235 synchronisiert ({n} CC-Preise abgeglichen)',
      auditSubtitleRedir: '301-Weiterleitungen von winnerwellstove.nl',
    },
  };

  const GUIDES = [
    {
      id: 'pipe-diameters',
      date: '12/24/26',
      img: './assets/editorial/journal_1.jpg',
      cat: { nl: 'Pijpdiameters', fr: 'Diamètres', en: 'Pipe Diameters', de: 'Rohrdurchmesser' },
      title: {
        nl: 'De juiste pijpdiameter kiezen',
        fr: 'Choisir le bon diamètre de conduit',
        en: 'Choosing the right pipe diameter',
        de: 'Den richtigen Rohrdurchmesser wählen',
      },
      body: {
        nl: `<p>Elke Winnerwell tentkachel werkt met één vaste pijpdiameter. Onderdelen zijn onderling <strong>niet</strong> uitwisselbaar zonder adapter:</p><ul><li><strong>Small (S) — Ø 53 mm / 2.1":</strong> Nomad S, Woodlander S en compacte 1–2 persoons tenten.</li><li><strong>Medium (M) — Ø 63 mm / 2.5":</strong> Nomad M, Woodlander M, Double View M. Ideaal voor Sibley Bell tenten 300–450.</li><li><strong>Large (L) — Ø 89 mm / 3.5":</strong> Nomad L, Woodlander L, External Air L. Voor Sibley 500–600 en overkappingen.</li></ul><p>Overgang nodig van Small naar Medium? Gebruik de officiële <strong>Pipe Adapter S → M (SKU 910472)</strong>.</p>`,
        fr: `<p>Chaque poêle de tente Winnerwell fonctionne avec un diamètre de conduit fixe. Les pièces ne sont <strong>pas</strong> interchangeables sans adaptateur :</p><ul><li><strong>Small (S) — Ø 53 mm / 2.1" :</strong> Nomad S, Woodlander S et tentes compactes 1–2 personnes.</li><li><strong>Medium (M) — Ø 63 mm / 2.5" :</strong> Nomad M, Woodlander M, Double View M. Idéal pour tentes Sibley Bell 300–450.</li><li><strong>Large (L) — Ø 89 mm / 3.5" :</strong> Nomad L, Woodlander L, External Air L. Pour Sibley 500–600 et grands abris.</li></ul><p>Besoin de passer de Small à Medium ? Utilisez l’<strong>adaptateur S → M (SKU 910472)</strong>.</p>`,
        en: `<p>Every Winnerwell tent stove is built around one fixed flue diameter. Components cannot be mixed across sizes without an adapter:</p><ul><li><strong>Small (S) — Ø 53 mm / 2.1":</strong> Nomad S, Woodlander S, compact 1–2 person tents.</li><li><strong>Medium (M) — Ø 63 mm / 2.5":</strong> Nomad M, Woodlander M, Double View M. Built for Sibley Bell tents 300–450.</li><li><strong>Large (L) — Ø 89 mm / 3.5":</strong> Nomad L, Woodlander L, External Air L. Built for Sibley 500–600 and cabins.</li></ul><p>Need to step up from Small to Medium? Use the <strong>Pipe Adapter S → M (SKU 910472)</strong>.</p>`,
        de: `<p>Jeder Winnerwell Zeltkachel-Typ basiert auf einem festen Rohrdurchmesser. Bauteile sind ohne Adapter <strong>nicht</strong> untereinander kombinierbar:</p><ul><li><strong>Small (S) — Ø 53 mm / 2.1":</strong> Nomad S, Woodlander S und kompakte 1–2-Personen-Zelte.</li><li><strong>Medium (M) — Ø 63 mm / 2.5":</strong> Nomad M, Woodlander M, Double View M. Optimal für Sibley Bell Zelte 300–450.</li><li><strong>Large (L) — Ø 89 mm / 3.5":</strong> Nomad L, Woodlander L, External Air L. Für Sibley 500–600 und große Unterstände.</li></ul><p>Übergang von Small auf Medium benötigt? Nutze den <strong>Pipe Adapter S → M (SKU 910472)</strong>.</p>`,
      },
    },
    {
      id: 'first-burn',
      date: '12/18/26',
      img: './assets/editorial/journal_2.jpg',
      cat: { nl: 'Installatie', fr: 'Installation', en: 'Installation', de: 'Installation' },
      title: {
        nl: 'Eerste keer schoonstoken & veiligheid',
        fr: 'Première chauffe & sécurité en tente',
        en: 'First burn-in & tent safety',
        de: 'Erstes Einbrennen & Sicherheit',
      },
      body: {
        nl: `<p>Stook een nieuwe kachel altijd eerst <strong>1–2 uur buiten</strong> in de open lucht schoon om eventuele productieresten te laten verdampen voordat je hem in een tent opstelt.</p><ul><li>Plaats een brandwerende mat onder de kachel.</li><li>Gebruik een <strong>Triple-Wall Heat Protector</strong> en silicone Flashing Kit bij de dakdoorvoer.</li><li>Houd minimaal 40 cm afstand tot tentdoek en monteer altijd een CO-melder.</li></ul>`,
        fr: `<p>Effectuez toujours une première chauffe d’<strong>1 à 2 heures à l’extérieur</strong> avant d’installer le poêle dans une tente afin d’éliminer les huiles résiduelles.</p><ul><li>Placez un tapis ignifugé sous le poêle.</li><li>Installez une <strong>protection triple paroi</strong> avec un kit Flashing en silicone au passage de toit.</li><li>Gardez au moins 40 cm de distance et installez un détecteur de CO certifié.</li></ul>`,
        en: `<p>Always cure a new stove with a <strong>1–2 hour outdoor burn-in</strong> before placing it inside a tent so residual oils burn off cleanly.</p><ul><li>Place a fireproof mat directly underneath the firebox.</li><li>Use a <strong>Triple-Wall Heat Protector</strong> with a silicone Flashing Kit at the roof exit.</li><li>Maintain at least 40 cm clearance and always mount a certified CO detector.</li></ul>`,
        de: `<p>Brenn einen neuen Ofen immer zuerst <strong>1–2 Stunden im Freien</strong> ein, damit eventuelle Produktionsrückstände sauber verdampfen.</p><ul><li>Lege eine feuerfeste Schutzmatte unter den Ofen.</li><li>Verwende einen <strong>Dreifachwand-Hitzeschutz</strong> samt Silikon-Flashing-Kit an der Dachdurchführung.</li><li>Halte mindestens 40 cm Abstand zur Zeltwand ein und montiere stets einen CO-Melder.</li></ul>`,
      },
    },
    {
      id: 'maintenance',
      date: '12/10/26',
      img: './assets/editorial/journal_3.jpg',
      cat: { nl: 'Onderhoud', fr: 'Entretien', en: 'Maintenance', de: 'Pflege' },
      title: {
        nl: 'Onderhoud van 304 RVS & glas',
        fr: 'Entretien de l’inox 304 & de la vitre',
        en: 'Caring for 304 steel & glass',
        de: 'Pflege von 304 Edelstahl & Glas',
      },
      body: {
        nl: `<p>Stook bij voorkeur droog, onbehandeld hout (&lt; 20% vocht). Reinig na elke trip het rookkanaal met een passende <strong>Pipe Brush (S/M/L)</strong> en veeg keramisch glas schoon met een vochtige doek en koude witte as.</p>`,
        fr: `<p>Utilisez du bois sec et non traité (&lt; 20 % d’humidité). Nettoyez le conduit après chaque sortie avec une <strong>brosse adaptée (S/M/L)</strong> et la vitre céramique avec un chiffon humide et un peu de cendre blanche froide.</p>`,
        en: `<p>Burn seasoned, untreated firewood (&lt; 20% moisture). Sweep the flue after each trip with a matching <strong>Pipe Brush (S/M/L)</strong> and polish ceramic viewing glass with a damp cloth and cold white ash.</p>`,
        de: `<p>Verheize trockenes, unbehandeltes Holz (&lt; 20 % Restfeuchte). Reinige das Rauchrohr nach jeder Tour mit einer passenden <strong>Rohrbürste (S/M/L)</strong> und das Keramikglas mit einem feuchten Tuch und kalter weißer Asche.</p>`,
      },
    },
  ];

  const STOCKISTS = [
    { name: 'CanvasCamp BV', badge: 'HQ / FLAGSHIP', location: 'Legen Heirweg 23 E, 9890 Gavere', country: 'BE', services: ['Showroom', 'B2B', 'Pickup'], link: '#/contact', labelKey: 'contact' },
    { name: 'Winnerwell NL Distribution', badge: 'OFFICIAL NL', location: 'Veilingweg 1, 5301 KM Zaltbommel', country: 'NL', services: ['Webshop', 'Service'], link: 'mailto:info@canvascamp.com', labelKey: 'emailLabel', ext: true },
    { name: 'CanvasCamp EU Online', badge: 'EUROPE', location: 'canvascamp.com', country: 'BE', services: ['Webshop', 'Showroom', 'B2B'], link: 'https://www.canvascamp.com/', labelKey: 'viewAll', ext: true },
  ];

  const PIPE_SPECS = {
    '53mm': {
      mm: 'Ø 53 mm',
      sub: '2.1 inch — Small (S)',
      title: { nl: 'Compacte tenten & solo-expedities', fr: 'Tentes compactes & solo', en: 'Compact shelters & solo trips', de: 'Kompaktzelte & Solotouren' },
      desc: {
        nl: 'Combineer uitsluitend Small pijpdelen, vonkenvangers en luchtregelaars met Small kachels (53 mm / 2.1").',
        fr: 'À associer uniquement avec des conduits, pare-étincelles et régulateurs Small (53 mm / 2.1").',
        en: 'Pair exclusively with Small flue sections, spark arrestors, and controllers (53 mm / 2.1").',
        de: 'Ausschließlich mit Small-Rohren, Funkenfängern und Zugreglern kombinieren (53 mm / 2.1").',
      },
      rows: [{ k: 'Diameter', v: '53 mm / 2.1"' }, { k: 'Series', v: 'Nomad S · Woodlander S' }, { k: 'Tent', v: '1–2 pers.' }, { k: 'Adapter → M', v: 'SKU 910472' }],
    },
    '63mm': {
      mm: 'Ø 63 mm',
      sub: '2.5 inch — Medium (M)',
      title: { nl: 'Bell tenten, tipi & 2–4 personen', fr: 'Tentes cloches, tipis & 2–4 pers.', en: 'Bell tents, tipis & 2–4 campers', de: 'Glockenzelte, Tipis & 2–4 Pers.' },
      desc: {
        nl: 'De standaardmaat voor Sibley Bell tenten (300–450). Past op alle Medium 63 mm / 2.5" aansluitingen.',
        fr: 'Le format standard pour les tentes Sibley Bell (300–450). Compatible avec toutes les sorties Medium 63 mm.',
        en: 'The go-to diameter for Sibley Bell tents (300–450). Fits all Medium 63 mm / 2.5" outlets.',
        de: 'Die Standardgröße für Sibley Bell Zelte (300–450). Passend für alle Medium 63 mm / 2.5" Anschlüsse.',
      },
      rows: [{ k: 'Diameter', v: '63 mm / 2.5"' }, { k: 'Series', v: 'Nomad M · Woodlander M · Double View M' }, { k: 'Tent', v: 'Sibley 300–450' }, { k: 'Flashing', v: 'SKU 910311' }],
    },
    '89mm': {
      mm: 'Ø 89 mm',
      sub: '3.5 inch — Large (L)',
      title: { nl: 'Grote bell tenten & glamping', fr: 'Grandes tentes & glamping', en: 'Large bell tents & glamping', de: 'Großzelte & Glamping' },
      desc: {
        nl: 'Maximale trek en warmteafgifte voor grote ruimtes en 4-seizoenen gebruik (89 mm / 3.5").',
        fr: 'Tirage et puissance thermique maximaux pour les grands espaces quatre saisons (89 mm / 3.5").',
        en: 'Maximum draft and heat output for spacious shelters and four-season stays (89 mm / 3.5").',
        de: 'Maximaler Zug und Wärmeleistung für große Zelte im Ganzjahreseinsatz (89 mm / 3.5").',
      },
      rows: [{ k: 'Diameter', v: '89 mm / 3.5"' }, { k: 'Series', v: 'Nomad L · Woodlander L · External Air L' }, { k: 'Tent', v: 'Sibley 500–600' }, { k: 'Flashing', v: 'SKU 910452' }],
    },
  };

  const FAQ_ITEMS = [
    { cat: 'usage', q: 'Voor welk gebruik zijn de Winnerwell kachels geschikt?', a: 'Voor recreatief gebruik in een tent, voortent of andere goed geventileerde ruimte. Niet geschikt voor residentieel gebruik.' },
    { cat: 'usage', q: 'Hoe ver moet de kachel van het tentdoek staan?', a: 'Minimaal <strong>60 cm</strong> tussen het doek en de achterkant/zijkanten van de kachel, en minimaal 60 cm tussen de kachel en de doorvoer. Gebruik altijd een flashing kit in combinatie met een dubbel- of driedubbelwandige pijp.' },
    { cat: 'usage', q: 'Hoe hoog moet de kachelpijp boven de tent uitsteken?', a: 'Wij adviseren dat de vonkenvanger minimaal <strong>50 cm boven de tent</strong> uitsteekt. Gebruik extra pijpdelen (lang of kort) om de doorvoer op de juiste hoogte te laten uitkomen.' },
    { cat: 'usage', q: 'Wat is het vermogen en welke brandstof gebruik ik?', a: 'Circa <strong>3,5 kWh per 1 kg droog hout</strong> (indicatief bij efficiënte verbranding). Stook uitsluitend droog, onbehandeld hout. Vermijd paraffineblokken, turf en geperste bruinkoolblokken.' },
    { cat: 'usage', q: 'Hoe maak ik de kachel het schoonst aan?', a: 'Via de <strong>Top-Down methode</strong> met aanmaakblokjes of berkenschors (van dode bomen). Vermijd (kranten)papier: dat kan omhoog dwarrelen en het tentdoek beschadigen.' },
    { cat: 'usage', q: 'Kan ik op de kachel koken?', a: 'Zeker — alle pannen en ketels met een vlakke bodem kunnen op de kookplaat gebruikt worden.' },
    { cat: 'install', q: 'Op welke ondergrond plaats ik de kachel?', a: 'Plaats de kachel stabiel en recht, nooit rechtstreeks op het grondzeil. Gebruik altijd een <strong>brandwerende mat</strong>. Bij de Woodlander-serie kunnen de poten verankerd worden met haringen.' },
    { cat: 'install', q: 'Kan ik de kachel direct uit de doos in de tent gebruiken?', a: 'Nee — eerst <strong>buiten schoonstoken</strong>: ontvet de kachel eerst met wat warm water (voorkomt ingebrande vingervlekken), laat drogen, bouw de hitte buiten rustig op tot alle walm weg is, en laat afkoelen.' },
    { cat: 'safety', q: 'Waar moet ik op letten bij gebruik in een tent?', a: 'Houd slaapzakken/kleding op afstand, vermijd struikelgevaar, reinig de pijp regelmatig, gebruik een brandwerende mat, houd een blusmiddel bij de hand en laat de kachel bij voorkeur niet onbeheerd branden. <em>CanvasCamp BV wijst elke aansprakelijkheid af voor oneigenlijk gebruik.</em>' },
    { cat: 'safety', q: 'Zijn ventilatie, CO-melder en rookmelder nodig?', a: '<strong>Ventilatie is altijd noodzakelijk.</strong> Een CO-melder wordt sterk aangeraden (<em>better safe than sorry</em>). Bij gebruik ’s nachts of onbeheerd is een rookmelder eveneens verstandig.' },
    { cat: 'safety', q: 'Kan de kachel branden bij harde wind of met naaldhout?', a: 'Alleen als tent en stormlijnen stevig verankerd zijn — bij twijfel: kachel uit. Vermijd naaldhout (lariks, grove den) vanwege extra vonken en roetaanslag. Extra gaas om de vonkenvanger vergroot risico op dichtroeten.' },
    { cat: 'safety', q: 'Mag een kachel in een polyester of nylon tent?', a: 'Wees uiterst voorzichtig met polyester/nylon doek en binnententen vanwege smeltrisico door warmte en vonken. Gebruik altijd volledige hittebescherming.' },
    { cat: 'care', q: 'Hoe onderhoud ik de aslaag, het glas en de pijpdelen?', a: 'Verwijder overtollige as met een Ash Scraper (let op: hete kooltjes kunnen lang blijven gloeien; niet bij groenafval). Maak het glas schoon met een vochtige 3-laags spons en koude witte houtas. Reinig de pijp regelmatig met de passende Pipe Brush (S/M/L).' },
    { cat: 'care', q: 'Zal de kachel roesten of vervormen?', a: 'Hoogwaardig <strong>304 RVS roest niet</strong>; verkleuring (patina) en lichte thermische vervorming bij hoge hitte of regen zijn normaal en beïnvloeden de werking niet.' },
    { cat: 'transport', q: 'Hoe vervoer ik de kachel en passen alle onderdelen erin?', a: 'Bij voorkeur in een Winnerwell draagtas (voorkomt roetvlekken in auto of tas). Alle standaard meegeleverde onderdelen passen in de bijbehorende tas, inclusief ruimte voor enkele extra accessoires.' },
  ];

  const FAQ_CATS = [
    { id: 'all', nl: 'Alles', fr: 'Tout', en: 'All', de: 'Alle' },
    { id: 'usage', nl: 'Gebruik', fr: 'Usage', en: 'Usage', de: 'Nutzung' },
    { id: 'install', nl: 'Installatie', fr: 'Installation', en: 'Installation', de: 'Installation' },
    { id: 'safety', nl: 'Veiligheid', fr: 'Sécurité', en: 'Safety', de: 'Sicherheit' },
    { id: 'care', nl: 'Onderhoud', fr: 'Entretien', en: 'Maintenance', de: 'Pflege' },
    { id: 'transport', nl: 'Vervoer', fr: 'Transport', en: 'Transport', de: 'Transport' },
  ];

  const CAROUSEL_SLIDES = [
    {
      type: 'video',
      src: './assets/media/meadow_bw_loop.mp4?v=omni3',
      poster: './assets/editorial/banner_bw.jpg',
      caption: {
        nl: 'Noordse weide — 304 RVS (Ping-Pong · 00:06)',
        fr: 'Prairie nordique — Inox 304 (Ping-Pong · 00:06)',
        en: 'Nordic Meadow — 304 Stainless (Ping-Pong · 00:06)',
        de: 'Nordische Wiese — 304 Edelstahl (Ping-Pong · 00:06)',
      },
    },
    {
      type: 'video',
      src: './assets/media/dusk_flame_loop.mp4?v=omni1',
      poster: './assets/editorial/spotlight_flame.jpg',
      caption: {
        nl: 'Schemer in bell tent — vuurgloed (Omni Film · 00:07)',
        fr: 'Crépuscule sous tente cloche — lueur (Film Omni · 00:07)',
        en: 'Dusk in Bell Tent — Firelight (Omni Film · 00:07)',
        de: 'Dämmerung im Glockenzelt — Glut (Omni Film · 00:07)',
      },
    },
    {
      type: 'image',
      src: './assets/editorial/hero_stove.jpg',
      caption: {
        nl: 'Open lucht — Nomad Series (Foto)',
        fr: 'Plein air — Série Nomad (Photo)',
        en: 'Open Air — Nomad Series (Still)',
        de: 'Im Freien — Nomad-Serie (Foto)',
      },
    },
    {
      type: 'video',
      src: './assets/media/twilight_lake_loop.mp4?v=omni2',
      poster: './assets/editorial/twilight_lake.jpg',
      caption: {
        nl: 'Blauwe uur aan het meer — bell tent (Ping-Pong · 00:09)',
        fr: 'Heure bleue au lac — tente cloche (Ping-Pong · 00:09)',
        en: 'Blue-Hour Lake — Bell Tent (Ping-Pong · 00:09)',
        de: 'Blaue Stunde am See — Glockenzelt (Ping-Pong · 00:09)',
      },
    },
  ];

  const GALLERY_ITEMS = [
    {
      src: './assets/editorial/banner_bw.jpg',
      type: 'image',
      tag: 'camp',
      wide: true,
      caption: { nl: 'Noordse weide — 304 RVS kachel', fr: 'Prairie nordique — Inox 304', en: 'Nordic Meadow — 304 Stainless', de: 'Nordische Wiese — 304 Edelstahl' },
    },
    {
      src: './assets/editorial/spotlight_flame.jpg',
      type: 'image',
      tag: 'camp',
      caption: { nl: 'Schemer in bell tent — vuurvaste mat', fr: 'Crépuscule sous tente cloche — tapis ignifugé', en: 'Dusk in Bell Tent — Fireproof Mat', de: 'Dämmerung im Glockenzelt — Schutzmatte' },
    },
    {
      src: './assets/editorial/grid_detail.jpg',
      type: 'image',
      tag: 'detail',
      caption: { nl: 'Geborsteld RVS rookkanaal — detailstudie', fr: 'Conduit en inox brossé — étude de détail', en: 'Brushed Flue Geometry — Detail Study', de: 'Gebürstetes Ofenrohr — Detailstudie' },
    },
    {
      src: './assets/editorial/hero_stove.jpg',
      type: 'image',
      tag: 'camp',
      caption: { nl: 'Open lucht — Nomad Series in hoog gras', fr: 'Plein air — Série Nomad dans l’herbe haute', en: 'Open Air — Nomad Series in Tall Grass', de: 'Im Freien — Nomad-Serie im hohen Gras' },
    },
    {
      src: './assets/editorial/journal_1.jpg',
      type: 'image',
      tag: 'detail',
      caption: { nl: 'Dakdoorvoer & triple-wall bescherming', fr: 'Passage de toit & protection triple paroi', en: 'Roof Exit & Triple-Wall Protector', de: 'Dachdurchführung & Dreifachwand-Schutz' },
    },
    {
      src: './assets/editorial/journal_2.jpg',
      type: 'image',
      tag: 'camp',
      caption: { nl: 'Avondstook achter keramisch glas', fr: 'Feu du soir derrière la vitre céramique', en: 'Evening Burn Behind Ceramic Glass', de: 'Abendfeuer hinter Keramikglas' },
    },
    {
      src: './assets/editorial/journal_3.jpg',
      type: 'image',
      tag: 'detail',
      caption: { nl: 'Percolator & RVS rooster — materiaalstudie', fr: 'Percolateur & grille inox — étude matière', en: 'Percolator & Grate — Material Study', de: 'Perkolator & Rost — Materialstudie' },
    },
    {
      src: './assets/media/meadow_bw_loop.mp4?v=omni3',
      poster: './assets/editorial/banner_bw.jpg',
      type: 'video',
      tag: 'motion',
      badge: 'PING-PONG · 00:06',
      wide: true,
      caption: { nl: 'Noordse weide — bries & lichte rook (00:06)', fr: 'Prairie nordique — brise & fumée légère (00:06)', en: 'Nordic Meadow — Breeze & Light Smoke (00:06)', de: 'Nordische Wiese — Brise & leichter Rauch (00:06)' },
    },
    {
      src: './assets/media/dusk_flame_loop.mp4?v=omni1',
      poster: './assets/editorial/spotlight_flame.jpg',
      type: 'video',
      tag: 'motion',
      badge: 'OMNI · 00:07',
      caption: { nl: 'Schemer in bell tent — levend vuur (00:07)', fr: 'Crépuscule sous tente cloche — feu vivant (00:07)', en: 'Dusk in Bell Tent — Live Flame (00:07)', de: 'Dämmerung im Glockenzelt — Flamme (00:07)' },
    },
    {
      src: './assets/media/twilight_lake_loop.mp4?v=omni2',
      poster: './assets/editorial/twilight_lake.jpg',
      type: 'video',
      tag: 'motion',
      badge: 'PING-PONG · 00:09',
      caption: { nl: 'Blauwe uur aan het meer — bell tent (00:09)', fr: 'Heure bleue au lac — tente cloche (00:09)', en: 'Blue-Hour Lake — Bell Tent (00:09)', de: 'Blaue Stunde am See — Glockenzelt (00:09)' },
    },
  ];

  // Detect initial language from ?lang= query param, localStorage, or default 'nl'
  const urlLang = new URLSearchParams(location.search).get('lang')?.toLowerCase();
  const storedLang = localStorage.getItem('ww_lang');
  const initialLang = SUPPORTED_LANGS.includes(urlLang)
    ? urlLang
    : SUPPORTED_LANGS.includes(storedLang)
    ? storedLang
    : 'nl';

  const state = {
    lang: initialLang,
    catalog: null,
    cart: JSON.parse(localStorage.getItem('ww_cart') || '[]'),
    filters: { collection: 'all', pipe: 'all', includeDrafts: false, sort: 'featured' },
    activePipeTab: '63mm',
    carouselIdx: 0,
    finderSize: '53mm',
    finderPriority: 'heat',
    faqCat: 'all',
    galleryFilter: 'all',
    lightboxIdx: -1,
    stockistCountry: 'all',
    stockistService: 'all',
    activeLegal: 'terms',
  };

  const t = (k) => I18N[state.lang]?.[k] ?? I18N.nl[k] ?? k;
  const colTitle = (handle) => COLLECTION_TITLES[handle]?.[state.lang] || handle;
  const colChip = (handle) => COLLECTION_CHIPS[handle]?.[state.lang] || colTitle(handle);
  const compatText = (p) => {
    if (state.lang === 'en') return p.compat_en;
    if (state.lang === 'fr') {
      if (p.pipe_code === '53mm') return 'Compatible avec les poêles Winnerwell Small (conduit Ø 53 mm / 2.1").';
      if (p.pipe_code === '63mm') return 'Compatible avec les poêles Winnerwell Medium (conduit Ø 63 mm / 2.5").';
      if (p.pipe_code === '89mm') return 'Compatible avec les poêles Winnerwell Large (conduit Ø 89 mm / 3.5").';
      return `Fait partie de la collection ${colTitle(p.collection)}. Vérifiez toujours les dimensions selon votre modèle.`;
    }
    if (state.lang === 'de') {
      if (p.pipe_code === '53mm') return 'Passend für Winnerwell Small Öfen (Ø 53 mm / 2.1" Rohrsystem).';
      if (p.pipe_code === '63mm') return 'Passend für Winnerwell Medium Öfen (Ø 63 mm / 2.5" Rohrsystem).';
      if (p.pipe_code === '89mm') return 'Passend für Winnerwell Large Öfen (Ø 89 mm / 3.5" Rohrsystem).';
      return `Teil der Kollektion ${colTitle(p.collection)}. Bitte prüfe die Maße anhand deines Ofenmodells.`;
    }
    return p.compat_nl;
  };

  const fmtEUR = (v) =>
    new Intl.NumberFormat(NUMBER_LOCALES[state.lang] || 'nl-NL', { style: 'currency', currency: 'EUR' }).format(Number(v) || 0);
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const qs = (s, r = document) => r.querySelector(s);
  const qsa = (s, r = document) => [...r.querySelectorAll(s)];
  const saveCart = () => localStorage.setItem('ww_cart', JSON.stringify(state.cart));
  const setLang = (lang) => {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    state.lang = lang;
    localStorage.setItem('ww_lang', lang);
    // Strip stale ?lang= in hash so re-renders never revert
    const raw = location.hash || '#/';
    const [path, query] = raw.split('?');
    if (query && query.includes('lang=')) {
      const p = new URLSearchParams(query);
      p.delete('lang');
      const next = p.toString() ? `${path}?${p.toString()}` : path;
      history.replaceState(null, '', next);
    }
    render();
  };

  const syncHashPipe = (pipe) => {
    const raw = (location.hash || '#/shop').replace(/^#/, '');
    const [path] = raw.split('?');
    const base = path === '/shop' || path.startsWith('/collection/') ? path : '/shop';
    const next = pipe && pipe !== 'all' ? `#${base}?pipe=${encodeURIComponent(pipe)}` : `#${base}`;
    history.replaceState(null, '', next);
  };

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
    qs('#lightbox')?.classList.remove('is-open');
    state.lightboxIdx = -1;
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

  const langOptionsHTML = () =>
    SUPPORTED_LANGS.map(
      (code) => `<option value="${code}" ${state.lang === code ? 'selected' : ''}>${LANG_LABELS[code]}</option>`
    ).join('');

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
    const skip = qs('.skip-link');
    if (skip) skip.textContent = t('skipToContent');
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
          <a href="#/gallery" class="menu-big-link" data-close-all><span>${esc(t('gallery'))}</span>${ARROW_SVG}</a>
          <a href="#/guides" class="menu-big-link" data-close-all><span>${esc(t('guides'))}</span>${ARROW_SVG}</a>
        </div>
        <div class="menu-sub-col">
          <h4>${esc(t('collectionsHeading'))}</h4>
          <ul class="menu-sub-list">
            ${(state.catalog?.collections || [])
              .map((c) => `<li><a href="#/collection/${c.handle}" data-close-all>${esc(colTitle(c.handle))} (${c.active})</a></li>`)
              .join('')}
          </ul>
          <h4>${esc(t('serviceHeading'))}</h4>
          <ul class="menu-sub-list">
            <li><a href="#/finder" data-close-all>${esc(t('finder'))}</a></li>
            <li><a href="#/stockists" data-close-all>${esc(t('stockists'))}</a></li>
            <li><a href="#/contact" data-close-all>${esc(t('contact'))}</a></li>
            <li><a href="#/legal/terms" data-close-all>${esc(t('terms'))}</a></li>
            <li><a href="#/decision-pack" data-close-all>${esc(t('decisionPack'))}</a></li>
            <li><a href="#/migration-audit" data-close-all>CSV &amp; 301 Audit</a></li>
          </ul>
        </div>
      </div>
      <div class="menu-drawer-foot">
        <a href="https://www.canvascamp.com" target="_blank" rel="noopener" class="cc-mark-link" aria-label="CanvasCamp BV">
          <img src="./assets/canvascamp-symbol.svg" alt="CanvasCamp" class="cc-symbol cc-symbol-lg">
          <span style="font-size:12px;color:var(--muted);">${esc(ENTITY.name)} · ${esc(ENTITY.addressByLang[state.lang])} · ${esc(ENTITY.vat)}</span>
        </a>
        <select class="ff-lang-select" data-lang-select aria-label="Language">${langOptionsHTML()}</select>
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
          <a href="https://www.canvascamp.com" target="_blank" rel="noopener" class="cc-mark-link cc-footer-lockup" aria-label="CanvasCamp BV">
            <img src="./assets/canvascamp-symbol.svg" alt="CanvasCamp" class="cc-symbol">
            <strong>© 2026 Winnerwell<sup>®</sup></strong>
          </a>
          <span class="ff-footer-muted">${esc(ENTITY.name)} · ${esc(ENTITY.vat)}</span>
          <span class="ff-footer-muted">${esc(ENTITY.addressByLang[state.lang])}</span>
        </div>
        <div class="ff-footer-col">
          <a href="#/legal/terms">${esc(t('terms'))}</a>
          <a href="#/legal/shipping">${esc(t('shipping'))}</a>
          <a href="#/legal/returns">${esc(t('returns'))}</a>
          <a href="#/legal/privacy">${esc(t('privacy'))}</a>
        </div>
        <div class="ff-footer-col">
          <a href="#/finder">${esc(t('finder'))}</a>
          <a href="#/gallery">${esc(t('gallery'))}</a>
          <a href="#/guides">${esc(t('guides'))}</a>
          <a href="#/stockists">${esc(t('stockists'))}</a>
          <a href="#/contact">${esc(t('contact'))}</a>
          <a href="#/decision-pack" class="ff-footer-muted">${esc(t('decisionPack'))}</a>
        </div>
        <div class="ff-footer-col" style="align-items:flex-end;">
          <select class="ff-lang-select" data-lang-select aria-label="Language">${langOptionsHTML()}</select>
        </div>
      </div>`;
  };

  // Pure FF Shop borderless product card
  const ffCardHTML = (p, opts = {}) => {
    const isSale = p.compare_at_price > p.price;
    const flag = !p.in_stock
      ? `<span class="ff-card-flag is-draft">${esc(t('draftBadge'))}</span>`
      : opts.isNew
      ? `<span class="ff-card-flag">${esc(t('newBadge'))}</span>`
      : p.pipe_code
      ? `<span class="ff-card-flag" style="color:var(--muted);font-weight:500;">${esc(p.pipe_code)}</span>`
      : '';
    return `
      <article class="ff-card">
        <div class="ff-card-media">
          <a href="#/product/${encodeURIComponent(p.handle)}" style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;">
            ${p.image_main ? `<img src="${esc(p.image_main)}" alt="${esc(p.title)}" ${opts.eager ? '' : 'loading="lazy"'}>` : blueprintHTML(p.sku)}
          </a>
          ${isSale ? `<span class="ff-card-circle-sale">${Math.round((1 - p.price / p.compare_at_price) * 100)}%</span>` : ''}
          ${p.in_stock ? `<button type="button" class="ff-quick-add" data-quick-add="${esc(p.sku)}">+ ${esc(t('addToBag'))}</button>` : ''}
        </div>
        <div class="ff-card-meta">
          <h3 class="ff-card-title"><a href="#/product/${encodeURIComponent(p.handle)}">${esc(p.title.replace('Winnerwell ', ''))}</a></h3>
          ${flag}
        </div>
        <div class="ff-card-price">${fmtEUR(p.price)}${isSale ? `<s>${fmtEUR(p.compare_at_price)}</s>` : ''}</div>
      </article>`;
  };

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
              ${esc(t('inStockComponents'))} (${items.length})
            </div>
            <div class="compat-chips">
              ${items.map((p) => `<a href="#/product/${encodeURIComponent(p.handle)}" class="chip">${esc(p.title.replace('Winnerwell ', ''))}</a>`).join('')}
            </div>
            <div style="margin-top:22px;display:flex;flex-wrap:wrap;gap:10px;">
              <a href="#/shop?pipe=${active}" class="pill-btn pill-btn-dark">${esc(t('filterBtn'))} ${spec.mm} <span class="pill-arrow">→</span></a>
              <a href="#/finder" class="pill-btn">${esc(t('finder'))} <span class="pill-arrow">→</span></a>
            </div>
          </div>
        </div>
      </section>`;
  };

  const renderHome = () => {
    const bySku = (s) => state.catalog.products.find((p) => p.sku === s);
    const gridItems = [
      { p: bySku('910234'), isNew: true },
      { p: bySku('910235') },
      { p: bySku('910434'), isNew: true },
      { p: bySku('910362') },
      { editorial: true },
      { p: bySku('910311') },
      { p: bySku('910452') },
      { p: bySku('910301') },
      { p: bySku('910398') },
    ];
    const mq = `<span>${esc(t('marquee'))}</span>`;

    return `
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

      <div class="marquee" aria-label="Shipping notice">
        <div class="marquee-track">${mq}${mq}${mq}${mq}${mq}${mq}</div>
      </div>

      <section class="ff-statement"><p>${esc(t('statement'))}</p></section>

      <section class="ff-grid-section">
        <div class="ff-product-grid">
          ${gridItems
            .map((slot) =>
              slot.editorial
                ? `<div class="ff-card"><div class="ff-card-media is-photo"><img src="./assets/editorial/grid_detail.jpg" alt="Brushed 304 stainless steel flue pipe macro detail"></div></div>`
                : slot.p
                ? ffCardHTML(slot.p, { eager: true, isNew: slot.isNew })
                : ''
            )
            .join('')}
        </div>
      </section>

      <section class="ff-banner" data-ff-carousel>
        <div class="ff-carousel" id="homeCarousel">
          <div class="ff-banner-frame" id="carouselFrame">
            ${CAROUSEL_SLIDES.map(
              (sl, i) => `
              <div class="ff-carousel-slide ${i === state.carouselIdx ? 'is-active' : ''}" data-slide="${i}">
                ${
                  sl.type === 'video'
                    ? `<video src="${esc(sl.src)}" ${i === state.carouselIdx ? 'autoplay' : ''} muted loop playsinline preload="${i === state.carouselIdx ? 'auto' : 'metadata'}" ${sl.poster ? `poster="${esc(sl.poster)}"` : ''}></video>`
                    : `<img src="${esc(sl.src)}" alt="${esc(sl.caption[state.lang])}" ${i === 0 ? '' : 'loading="lazy"'}>`
                }
              </div>`
            ).join('')}
            <button type="button" class="ff-carousel-edge prev" data-car-prev aria-label="Previous slide">[←] Prev</button>
            <button type="button" class="ff-carousel-edge next" data-car-next aria-label="Next slide">Next [→]</button>
          </div>
          <div class="ff-carousel-bar">
            <div class="ff-carousel-meta">
              <span class="ff-carousel-index" id="carIndex">(${String(state.carouselIdx + 1).padStart(2, '0')} / ${String(CAROUSEL_SLIDES.length).padStart(2, '0')})</span>
              <span class="ff-carousel-caption" id="carCaption">${esc(CAROUSEL_SLIDES[state.carouselIdx].caption[state.lang])}</span>
            </div>
            <div class="ff-carousel-progress">
              ${CAROUSEL_SLIDES.map(
                (_, i) => `<button type="button" class="ff-prog-seg ${i < state.carouselIdx ? 'is-done' : i === state.carouselIdx ? 'is-active' : ''}" data-car-goto="${i}" aria-label="Slide ${i + 1}"><span class="ff-prog-fill"></span></button>`
              ).join('')}
            </div>
            <div class="ff-carousel-btns">
              <button type="button" class="circle-arrow" data-car-prev aria-label="Previous">←</button>
              <button type="button" class="circle-arrow" data-car-next aria-label="Next">→</button>
            </div>
          </div>
        </div>
      </section>

      <section class="ff-spotlight">
        <div></div>
        <div class="ff-spotlight-box">
          <div class="ff-spotlight-label">${esc(t('spotlightLabel'))}</div>
          <p class="ff-spotlight-copy">${esc(t('spotlightCopy'))}</p>
          <a href="#/product/winnerwell-nomad-cook-camping-stove-s" class="pill-btn">${esc(t('spotlightBtn'))} <span class="pill-arrow">→</span></a>
        </div>
      </section>

      ${pipeSectionHTML()}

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

      <section class="ff-about-block">
        <p>${esc(t('aboutCopy'))}</p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
          <a href="#/contact" class="pill-btn">${esc(t('aboutBtn'))} <span class="pill-arrow">→</span></a>
          <a href="#/gallery" class="pill-btn">${esc(t('gallery'))} <span class="pill-arrow">→</span></a>
        </div>
      </section>`;
  };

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

    const title = f.collection !== 'all' ? colTitle(f.collection) : t('catAll');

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
                ${esc(colChip(c.handle))}
              </button>`
              )
              .join('')}
          </div>
          <div class="filter-group">
            <select class="filter-select" id="pipeFilterSelect" aria-label="Pipe diameter">
              <option value="all" ${f.pipe === 'all' ? 'selected' : ''}>${esc(t('allPipes'))}</option>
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

  const renderProduct = (handle) => {
    const p = state.catalog.products.find((x) => x.handle === decodeURIComponent(handle));
    if (!p) {
      return `<section class="page-section"><div class="empty-state"><h1>${esc(t('productNotFound'))}</h1><a href="#/shop" class="pill-btn pill-btn-dark" style="margin-top:16px;">${esc(t('catAll'))} →</a></div></section>`;
    }
    const siblings = state.catalog.products
      .filter((x) => x.family_group === p.family_group && x.size_badge && x.sku !== p.sku)
      .concat(p.size_badge ? [p] : [])
      .sort((a, b) => ['S', 'M', 'L', 'XL', 'S→M'].indexOf(a.size_badge) - ['S', 'M', 'L', 'XL', 'S→M'].indexOf(b.size_badge));
    const smartPriority = p.collection === 'houtkachels'
      ? ['910311', '910452', '941003', '910301', '910396', '910362', '910397']
      : [];
    const smartItems = smartPriority
      .map((s) => state.catalog.products.find((x) => x.sku === s && x.in_stock && x.sku !== p.sku))
      .filter(Boolean);
    const related = smartItems.length
      ? smartItems.slice(0, 3)
      : state.catalog.products
          .filter((x) => x.in_stock && x.sku !== p.sku && (x.collection === p.collection || (p.pipe_code && x.pipe_code === p.pipe_code)))
          .slice(0, 3);

    return `
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="#/">${esc(t('home'))}</a><span>/</span>
        <a href="#/collection/${p.collection}">${esc(colTitle(p.collection))}</a><span>/</span>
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
            <span style="font-size:11.5px;color:var(--muted);margin-left:auto;">${esc(t('vatShort'))} · ${esc(p.price_source)}</span>
          </div>
          ${
            siblings.length > 1
              ? `<div><div class="mono-sm" style="color:var(--muted);margin-bottom:8px;">${esc(t('sizesInSeries'))}</div>
                   <div class="size-pills">${siblings.map((s) => `<a href="#/product/${encodeURIComponent(s.handle)}" class="size-pill ${s.sku === p.sku ? 'is-active' : ''} ${!s.in_stock ? 'is-draft' : ''}">${esc(s.size_badge)}</a>`).join('')}</div>
                 </div>`
              : ''
          }
          <div class="pdp-meta-grid">
            <div class="pdp-meta-cell"><span class="mono-sm">${esc(t('pipeLabel'))}</span><span>${esc(p.pipe_label || t('universal'))}</span></div>
            <div class="pdp-meta-cell"><span class="mono-sm">${esc(t('materialLabel'))}</span><span>${esc(p.material)}</span></div>
            <div class="pdp-meta-cell"><span class="mono-sm">${esc(t('weightLabel'))}</span><span class="tabular">${p.weight_g > 0 ? `${(p.weight_g / 1000).toFixed(2)} kg` : '—'}</span></div>
            <div class="pdp-meta-cell"><span class="mono-sm">${esc(t('stockLabel'))}</span><span>${p.in_stock ? esc(t('inStockCount').replace('{n}', p.stock_qty)) : esc(t('draftZero'))}</span></div>
          </div>
          <div class="pdp-buy-row">
            <div class="qty-stepper">
              <button type="button" class="qty-btn" id="pdpQtyDec">−</button>
              <span class="qty-val" id="pdpQtyVal">1</span>
              <button type="button" class="qty-btn" id="pdpQtyInc">+</button>
            </div>
            <button type="button" class="btn btn-primary" id="pdpAddBtn" data-sku="${esc(p.sku)}" data-max-qty="${Math.max(1, p.stock_qty)}" ${!p.in_stock ? 'disabled' : ''}>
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
              <div class="accordion-panel"><div class="accordion-inner"><div class="accordion-content"><p>${esc(compatText(p))}</p></div></div></div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger" data-acc-btn aria-expanded="false"><span>${esc(t('delivery'))}</span><span class="accordion-icon"></span></button>
              <div class="accordion-panel"><div class="accordion-inner"><div class="accordion-content"><p>${esc(t('deliveryBody'))}</p></div></div></div>
            </div>
          </div>
        </div>
      </section>
      ${related.length ? `<section class="page-section"><div class="section-head-ff"><h2 class="section-title-ff">${esc(t('pairWith'))}</h2></div><div class="ff-product-grid">${related.map((x) => ffCardHTML(x)).join('')}</div></section>` : ''}`;
  };

  const getFilteredGallery = () =>
    state.galleryFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.tag === state.galleryFilter);

  const openLightbox = (idx) => {
    const items = getFilteredGallery();
    if (!items.length) return;
    const norm = ((idx % items.length) + items.length) % items.length;
    state.lightboxIdx = norm;
    const it = items[norm];
    qs('#lbCaption').textContent = it.caption[state.lang] || it.caption.en;
    qs('#lbCounter').textContent = `${String(norm + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    qs('#lbStage').innerHTML =
      it.type === 'video'
        ? `<video src="${esc(it.src)}" autoplay muted loop playsinline controls></video>`
        : `<img src="${esc(it.src)}" alt="${esc(it.caption[state.lang])}">`;
    qs('#lightbox').classList.add('is-open');
    document.body.classList.add('scroll-locked');
  };

  const renderGallery = () => {
    const items = getFilteredGallery();
    const stillCount = items.filter((g) => g.type !== 'video').length;
    const motionCount = items.filter((g) => g.type === 'video').length;
    const countLabel = [
      stillCount ? `${stillCount} still${stillCount === 1 ? '' : 's'}` : '',
      motionCount ? `${motionCount} loop${motionCount === 1 ? '' : 's'}` : '',
    ].filter(Boolean).join(' · ');
    const tabs = [
      { id: 'all', nl: 'Alles', fr: 'Tout', en: 'All', de: 'Alle' },
      { id: 'camp', nl: 'Camp', fr: 'Camp', en: 'Camp', de: 'Camp' },
      { id: 'detail', nl: 'Detail', fr: 'Détail', en: 'Detail', de: 'Detail' },
      { id: 'motion', nl: 'Film / Video', fr: 'Vidéo', en: 'Motion', de: 'Film' },
    ];
    return `
      <section class="page-section">
        <div class="section-head-ff" style="margin-bottom:14px;">
          <h1 class="section-title-ff">${esc(t('gallery'))}</h1>
          <span style="font-size:12px;color:var(--muted);">${esc(t('gallerySub'))}</span>
        </div>
        <div class="filter-bar">
          <div class="filter-group">
            ${tabs.map((tb) => `<button type="button" class="chip ${state.galleryFilter === tb.id ? 'is-active' : ''}" data-gallery-filter="${tb.id}">${esc(tb[state.lang])}</button>`).join('')}
          </div>
          <span style="font-size:11.5px;color:var(--muted);">${esc(countLabel)}</span>
        </div>
        <div class="ff-gallery-grid">
          ${items
            .map(
              (g, i) => `
            <figure class="ff-gallery-item ${g.wide ? 'is-wide' : ''}">
              <button type="button" class="ff-gallery-frame" data-lightbox-open="${i}" aria-label="${esc(g.caption[state.lang])}">
                ${
                  g.type === 'video'
                    ? `<video src="${esc(g.src)}" autoplay muted loop playsinline preload="metadata" ${g.poster ? `poster="${esc(g.poster)}"` : ''}></video>`
                    : `<img src="${esc(g.src)}" alt="${esc(g.caption[state.lang])}" ${i < 2 ? '' : 'loading="lazy"'}>`
                }
              </button>
              <figcaption class="ff-gallery-cap">
                <span>${esc(g.caption[state.lang])}</span>
                <span class="ff-journal-date" style="text-transform:uppercase;font-size:11px;">${g.type === 'video' ? esc(g.badge || 'OMNI') : esc(g.tag)}</span>
              </figcaption>
            </figure>`
            )
            .join('')}
        </div>
      </section>`;
  };

  const renderGuides = () => {
    const filteredFaq = state.faqCat === 'all' ? FAQ_ITEMS : FAQ_ITEMS.filter((f) => f.cat === state.faqCat);
    return `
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
    ${pipeSectionHTML()}
    <section class="page-section">
      <div class="section-head-ff" style="margin-bottom:14px;">
        <h2 class="section-title-ff">FAQ (${filteredFaq.length})</h2>
        <span style="font-size:11.5px;color:var(--muted);">Migrated from winnerwellstove.nl</span>
      </div>
      <div class="filter-bar">
        <div class="filter-group">
          ${FAQ_CATS.map((c) => `<button type="button" class="chip ${state.faqCat === c.id ? 'is-active' : ''}" data-faq-cat="${c.id}">${esc(c[state.lang])}</button>`).join('')}
        </div>
      </div>
      <div class="accordion-list">
        ${filteredFaq
          .map(
            (f, idx) => `
          <div class="accordion-item ${idx === 0 ? 'is-open' : ''}">
            <button type="button" class="accordion-trigger" data-acc-btn aria-expanded="${idx === 0}"><span>${esc(f.q)}</span><span class="accordion-icon"></span></button>
            <div class="accordion-panel"><div class="accordion-inner"><div class="accordion-content"><p style="margin:0;">${f.a}</p></div></div></div>
          </div>`
          )
          .join('')}
      </div>
    </section>`;
  };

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
            <a href="${esc(s.link)}" ${s.ext ? 'target="_blank" rel="noopener"' : ''} class="pill-btn">${esc(t(s.labelKey))} <span class="pill-arrow">→</span></a>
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
          <p style="margin:0 0 22px;color:var(--muted);">${esc(t('contactIntro'))}</p>
          <dl class="pipe-spec-list">
            <div class="pipe-spec-row"><dt>${esc(t('addrLabel'))}</dt><dd>${esc(ENTITY.addressByLang[state.lang])}</dd></div>
            <div class="pipe-spec-row"><dt>${esc(t('vatLabel'))}</dt><dd class="tabular">${esc(ENTITY.vat)}</dd></div>
            <div class="pipe-spec-row"><dt>IBAN</dt><dd class="tabular">BE10 0016 0186 8104</dd></div>
            <div class="pipe-spec-row"><dt>${esc(t('emailLabel'))}</dt><dd><a href="mailto:${esc(ENTITY.email)}" style="text-decoration:underline;">${esc(ENTITY.email)}</a></dd></div>
            <div class="pipe-spec-row"><dt>${esc(t('phoneLabel'))}</dt><dd class="tabular">${esc(ENTITY.phone)}</dd></div>
          </dl>
        </div>
        <form id="contactForm">
          <div class="form-field"><label for="cName">${esc(t('nameLabel'))}</label><input id="cName" class="form-input" type="text" required></div>
          <div class="form-field"><label for="cEmail">${esc(t('emailLabel'))}</label><input id="cEmail" class="form-input" type="email" required></div>
          <div class="form-field"><label for="cMsg">${esc(t('msgLabel'))}</label><textarea id="cMsg" class="form-textarea" required></textarea></div>
          <button type="submit" class="btn btn-primary">${esc(t('sendBtn'))}</button>
          <div id="contactFormStatus"></div>
        </form>
      </div>
    </section>`;

  const renderLegal = (tab) => {
    state.activeLegal = tab || 'terms';
    const note = state.lang !== 'nl' && (state.activeLegal === 'terms' || state.activeLegal === 'privacy') ? `<div style="padding:12px 16px;background:var(--surface);margin-bottom:20px;font-size:12.5px;">${esc(t('legalFallbackNote'))}</div>` : '';
    const title =
      state.activeLegal === 'privacy'
        ? t('privacy')
        : state.activeLegal === 'returns'
        ? t('returns')
        : state.activeLegal === 'shipping'
        ? t('shipping')
        : t('terms');
    const content =
      state.activeLegal === 'privacy'
        ? note + state.catalog.legal.privacy_nl
        : state.activeLegal === 'returns'
        ? t('returnsHtml')
        : state.activeLegal === 'shipping'
        ? t('shippingHtml')
        : note + state.catalog.legal.terms_nl;
    return `
      <section class="page-section">
        <div class="section-head-ff"><h1 class="section-title-ff">${esc(title)}</h1></div>
        <div class="legal-layout">
          <nav class="legal-nav">
            <a href="#/legal/terms" class="legal-nav-btn ${state.activeLegal === 'terms' ? 'is-active' : ''}">${esc(t('terms'))}</a>
            <a href="#/legal/shipping" class="legal-nav-btn ${state.activeLegal === 'shipping' ? 'is-active' : ''}">${esc(t('shipping'))}</a>
            <a href="#/legal/returns" class="legal-nav-btn ${state.activeLegal === 'returns' ? 'is-active' : ''}">${esc(t('returns'))}</a>
            <a href="#/legal/privacy" class="legal-nav-btn ${state.activeLegal === 'privacy' ? 'is-active' : ''}">${esc(t('privacy'))}</a>
          </nav>
          <div class="legal-prose">${content}</div>
        </div>
      </section>`;
  };

  const buildFinderKit = () => {
    const bySku = (s) => state.catalog.products.find((p) => p.sku === s);
    let skus = [];
    if (state.finderSize === '53mm') {
      skus =
        state.finderPriority === 'ultralight'
          ? ['910223-82', '910396', '910397', '941003']
          : state.finderPriority === 'cook'
          ? ['910234', '910301', '910311', '910434', '941003']
          : ['910234', '910396', '910397', '910311', '941003'];
    } else if (state.finderSize === '63mm') {
      skus = ['910207', '910363', '910311', '910434', '941003'];
    } else {
      skus = ['910201', '910362', '910452', '910315', '941003'];
    }
    return skus.map(bySku).filter(Boolean);
  };

  const renderFinder = () => {
    const kit = buildFinderKit();
    const inStockKit = kit.filter((x) => x.in_stock);
    const total = inStockKit.reduce((s, x) => s + x.price, 0);
    return `
      <section class="page-section">
        <div class="section-head-ff" style="margin-bottom:16px;">
          <h1 class="section-title-ff">${esc(t('finder'))}</h1>
          <span class="mono-sm" style="color:var(--muted);">3-Step Setup</span>
        </div>

        <div class="mono-sm" style="color:var(--muted);margin-bottom:10px;">01 / Shelter size &amp; flue diameter</div>
        <div class="finder-grid">
          <button type="button" class="finder-option ${state.finderSize === '53mm' ? 'is-active' : ''}" data-finder-size="53mm">
            <strong>Compact 1–2p</strong><span>Ø 53 mm / 2.1" — Small (S) · In stock</span>
          </button>
          <button type="button" class="finder-option ${state.finderSize === '63mm' ? 'is-active' : ''}" data-finder-size="63mm">
            <strong>Sibley Bell 300–450</strong><span>Ø 63 mm / 2.5" — Medium (M)</span>
          </button>
          <button type="button" class="finder-option ${state.finderSize === '89mm' ? 'is-active' : ''}" data-finder-size="89mm">
            <strong>Sibley 500–600 / Cabin</strong><span>Ø 89 mm / 3.5" — Large (L)</span>
          </button>
        </div>

        <div class="mono-sm" style="color:var(--muted);margin-bottom:10px;">02 / Primary use</div>
        <div class="finder-grid">
          <button type="button" class="finder-option ${state.finderPriority === 'heat' ? 'is-active' : ''}" data-finder-prio="heat">
            <strong>All-Round Heating</strong><span>Balanced airflow &amp; roof protection</span>
          </button>
          <button type="button" class="finder-option ${state.finderPriority === 'cook' ? 'is-active' : ''}" data-finder-prio="cook">
            <strong>Cooking &amp; Comfort</strong><span>Includes water tank &amp; percolator</span>
          </button>
          <button type="button" class="finder-option ${state.finderPriority === 'ultralight' ? 'is-active' : ''}" data-finder-prio="ultralight">
            <strong>Ultralight Backpack</strong><span>Minimal pack weight &amp; flat-pack</span>
          </button>
        </div>

        <div class="mono-sm" style="color:var(--muted);margin:28px 0 14px;">03 / Recommended kit (${inStockKit.length} in stock / ${kit.length} items)</div>
        <div class="ff-product-grid">${kit.map((p) => ffCardHTML(p)).join('')}</div>

        <div class="finder-kit-bar">
          <div>
            <div class="mono-sm" style="color:var(--muted);margin-bottom:4px;">In-stock bundle total (${inStockKit.length} SKU)</div>
            <strong style="font-size:22px;font-variant-numeric:tabular-nums;">${fmtEUR(total)}</strong>
          </div>
          <button type="button" class="btn btn-primary" data-add-kit="${inStockKit.map((x) => x.sku).join(',')}" ${inStockKit.length === 0 ? 'disabled' : ''}>
            ${esc(t('addKit'))} (${inStockKit.length}) →
          </button>
        </div>
      </section>`;
  };

  const renderDecisionPack = () => `
    <section class="page-section">
      <div class="section-head-ff">
        <h1 class="section-title-ff">${esc(t('decisionPack'))}</h1>
        <span class="mono-sm" style="color:var(--muted);">CanvasCamp BV · Executive Summary</span>
      </div>
      <div class="pipe-tabs" style="margin-bottom:36px;">
        <div class="pipe-tab"><span class="pipe-tab-mm">53 / 160</span><span class="pipe-tab-sub">Active / total valid SKUs (53/53 preview photos)</span></div>
        <div class="pipe-tab"><span class="pipe-tab-mm">93 / 93</span><span class="pipe-tab-sub">100% exact 1-to-1 product 301 redirects</span></div>
        <div class="pipe-tab"><span class="pipe-tab-mm">4 Lang</span><span class="pipe-tab-sub">NL / FR / EN / DE + 1,440 Translate &amp; Adapt rows</span></div>
      </div>

      <h2 class="section-title-ff" style="font-size:22px;margin-bottom:8px;">Exact Online Integration</h2>
      <div class="dp-table-wrap">
        <table class="dp-table">
          <thead><tr><th>Option</th><th>Connector</th><th>Scope</th><th>Est. Cost</th><th>Timeline</th></tr></thead>
          <tbody>
            <tr><td><strong>A. Recommended</strong></td><td>Combidesk / xCore</td><td>Stock sync (Exact → Shopify), orders &amp; invoices</td><td>€29–€79 / mo</td><td>1–2 days</td></tr>
            <tr><td>B. Custom API</td><td>Direct REST middleware</td><td>Multi-warehouse &amp; bundle BOM explosion</td><td>Dev time</td><td>1–2 weeks</td></tr>
          </tbody>
        </table>
      </div>

      <h2 class="section-title-ff" style="font-size:22px;margin-bottom:8px;">B2B + Peppol E-Invoicing</h2>
      <div class="dp-table-wrap">
        <table class="dp-table">
          <thead><tr><th>Path</th><th>Best For</th><th>Features</th><th>Est. Cost</th></tr></thead>
          <tbody>
            <tr><td><strong>Phase 1 (Recommended)</strong></td><td>Shopify Grow/Advanced + B2B App</td><td>Wholesale price lists, VIES EU VAT, <strong>Peppol via Exact Online</strong></td><td>€39–€164 / mo</td></tr>
            <tr><td>Phase 2 (Scale)</td><td>Shopify Plus B2B</td><td>Native Company Profiles, Net 30/60, multi-catalogs</td><td>€2,300+ / mo</td></tr>
          </tbody>
        </table>
      </div>

      <h2 class="section-title-ff" style="font-size:22px;margin-bottom:12px;">Open Decisions for Tuesday 29/12</h2>
      <div class="legal-prose">
        <ol>
          <li><strong>Free shipping threshold:</strong> legacy <code>€75 NL / €100 BE</code> vs. unified <code>€150 Benelux</code>.</li>
          <li><strong>Connector choice:</strong> Combidesk vs. xCore for Exact Online stock + order sync.</li>
          <li><strong>Catalog sign-off:</strong> 47-row <code>winnerwell_koen_action_sheet.csv</code> (missing SKU <code>WW-REVIEW-BBQ-RVS</code>, placeholder <code>0,100 kg</code> weights, final studio photo approvals).</li>
          <li><strong>Go-live translations:</strong> review <code>winnerwell_translations_shopify.csv</code> (1,440 FR/EN/DE draft rows) + FR/EN/DE legal pages.</li>
        </ol>
      </div>
    </section>`;

  const renderAudit = () => {
    const s = state.catalog.summary;
    return `
      <section class="page-section">
        <div class="section-head-ff"><h1 class="section-title-ff">Shopify CSV &amp; 301 Audit</h1></div>
        <div class="pipe-tabs" style="margin-bottom:32px;">
          <div class="pipe-tab"><span class="pipe-tab-mm">${s.imported_products}</span><span class="pipe-tab-sub">${esc(t('auditSubtitleActive').replace('{a}', s.active_in_stock).replace('{d}', s.draft_zero_or_neg_stock).replace('{j}', s.excluded_junk))}</span></div>
          <div class="pipe-tab"><span class="pipe-tab-mm">€ 119,00</span><span class="pipe-tab-sub">${esc(t('auditSubtitlePrice').replace('{n}', s.cc_synced_prices))}</span></div>
          <div class="pipe-tab"><span class="pipe-tab-mm">${s.redirects_count}</span><span class="pipe-tab-sub">${esc(t('auditSubtitleRedir'))}</span></div>
        </div>
        <div class="legal-prose">
          <p><strong>Content parity:</strong> 93/93 (100%) exact 1-to-1 product redirects, 46/53 active products with photos, 15 migrated FAQ Q&amp;As across 5 categories, EU Model Withdrawal Form, Delivery &amp; Shipping draft page, and 4 locales (<strong>NL · FR · EN · DE</strong>).</p>
        </div>
      </section>`;
  };

  const render = () => {
    if (!state.catalog) return;
    const raw = (location.hash || '#/').replace(/^#/, '');
    const [path, query] = raw.split('?');
    const params = new URLSearchParams(query || '');

    // Sync ?lang= only if present in hash
    if (params.get('lang') && SUPPORTED_LANGS.includes(params.get('lang'))) {
      state.lang = params.get('lang');
      localStorage.setItem('ww_lang', state.lang);
    }

    renderShell();

    // Sync collection + pipe state deterministically from URL route
    if (path === '/shop') {
      state.filters.collection = 'all';
      state.filters.pipe = params.get('pipe') || 'all';
    } else if (path.startsWith('/collection/')) {
      state.filters.collection = path.replace('/collection/', '');
      state.filters.pipe = params.get('pipe') || 'all';
    }

    const app = qs('#app');
    if (path === '/' || path === '') app.innerHTML = renderHome();
    else if (path === '/shop' || path.startsWith('/collection/')) app.innerHTML = renderCollection();
    else if (path.startsWith('/product/')) app.innerHTML = renderProduct(path.replace('/product/', ''));
    else if (path === '/guides') app.innerHTML = renderGuides();
    else if (path === '/finder') app.innerHTML = renderFinder();
    else if (path === '/decision-pack') app.innerHTML = renderDecisionPack();
    else if (path === '/gallery') app.innerHTML = renderGallery();
    else if (path === '/stockists') app.innerHTML = renderStockists();
    else if (path === '/contact') app.innerHTML = renderContact();
    else if (path.startsWith('/legal/')) app.innerHTML = renderLegal(path.replace('/legal/', ''));
    else if (path === '/migration-audit') app.innerHTML = renderAudit();
    else app.innerHTML = renderHome();
    renderCart();
    initCarousel();
    initMotion();
  };

  let carouselTimer;
  const initCarousel = () => {
    clearTimeout(carouselTimer);
    const root = qs('#homeCarousel');
    if (!root) return;
    const slides = qsa('.ff-carousel-slide', root);
    const segs = qsa('.ff-prog-seg', root);
    const frame = qs('#carouselFrame', root);
    const idxEl = qs('#carIndex', root);
    const capEl = qs('#carCaption', root);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pad = (n) => String(n).padStart(2, '0');

    const scheduleNext = () => {
      clearTimeout(carouselTimer);
      if (!reduced && !root.classList.contains('is-paused')) {
        carouselTimer = setTimeout(() => go(state.carouselIdx + 1), 6000);
      }
    };

    const go = (next) => {
      const idx = ((next % slides.length) + slides.length) % slides.length;
      state.carouselIdx = idx;
      slides.forEach((s, i) => {
        const active = i === idx;
        s.classList.toggle('is-active', active);
        const vid = qs('video', s);
        if (vid) {
          if (active) vid.play().catch(() => {});
          else vid.pause();
        }
      });
      segs.forEach((seg, i) => {
        seg.classList.remove('is-active', 'is-done');
        if (i < idx) seg.classList.add('is-done');
        else if (i === idx) {
          void seg.offsetWidth;
          seg.classList.add('is-active');
        }
      });
      if (idxEl) idxEl.textContent = `(${pad(idx + 1)} / ${pad(slides.length)})`;
      if (capEl) capEl.textContent = CAROUSEL_SLIDES[idx].caption[state.lang];
      scheduleNext();
    };

    root.addEventListener('click', (e) => {
      if (e.target.closest('[data-car-prev]')) go(state.carouselIdx - 1);
      else if (e.target.closest('[data-car-next]')) go(state.carouselIdx + 1);
      const goto = e.target.closest('[data-car-goto]');
      if (goto) go(Number(goto.dataset.carGoto));
    });

    root.addEventListener('mouseenter', () => {
      root.classList.add('is-paused');
      clearTimeout(carouselTimer);
    });
    root.addEventListener('mouseleave', () => {
      root.classList.remove('is-paused');
      scheduleNext();
    });

    // Touch / pointer swipe
    let startX = null;
    frame?.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    frame?.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 48) go(dx < 0 ? state.carouselIdx + 1 : state.carouselIdx - 1);
    });

    // Ensure only the active slide's video plays on initial mount
    slides.forEach((s, i) => {
      const vid = qs('video', s);
      if (!vid) return;
      if (i === state.carouselIdx && !reduced) vid.play().catch(() => {});
      else vid.pause();
    });

    scheduleNext();
  };

  // Simon Holm-inspired GSAP + ScrollTrigger choreography (safe reduced-motion bypass)
  const initMotion = () => {
    if (!window.gsap || !window.ScrollTrigger) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.getAll().forEach((st) => st.kill());

    // Hairline draws + calm baseline text lifts
    const heroTag = qs('.ff-hero-tagline');
    if (heroTag) {
      gsap.from(heroTag, { y: 18, opacity: 0, duration: 0.85, ease: 'power4.out', clearProps: 'transform,opacity' });
    }
    const catRows = qsa('.ff-cat-row');
    if (catRows.length) {
      gsap.from(catRows, { y: 14, opacity: 0, duration: 0.68, stagger: 0.055, ease: 'power3.out', delay: 0.08, clearProps: 'transform,opacity' });
    }
    const heroImg = qs('.ff-hero-stage img');
    if (heroImg) {
      gsap.fromTo(
        heroImg,
        { yPercent: -3, scale: 1.06 },
        {
          yPercent: 3,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: { trigger: '.ff-hero', start: 'top top', end: 'bottom top', scrub: true },
        }
      );
    }

    qsa('.ff-statement p, .ff-about-block p, .section-title-ff, .ff-spotlight-box').forEach((el) => {
      gsap.from(el, {
        y: 26,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });

    qsa('.ff-product-grid, .ff-journal-grid').forEach((grid) => {
      const children = qsa(':scope > *', grid);
      if (!children.length) return;
      gsap.from(children.slice(0, 12), {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: grid, start: 'top 88%', once: true },
      });
    });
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
      const col = cb.dataset.filterCol;
      state.filters.collection = col;
      const base = col === 'all' ? '#/shop' : `#/collection/${col}`;
      const next = state.filters.pipe && state.filters.pipe !== 'all' ? `${base}?pipe=${encodeURIComponent(state.filters.pipe)}` : base;
      history.replaceState(null, '', next);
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
    const fs = e.target.closest('[data-finder-size]');
    if (fs) {
      state.finderSize = fs.dataset.finderSize;
      render();
      return;
    }
    const fp = e.target.closest('[data-finder-prio]');
    if (fp) {
      state.finderPriority = fp.dataset.finderPrio;
      render();
      return;
    }
    const ak = e.target.closest('[data-add-kit]');
    if (ak) {
      const skus = ak.dataset.addKit.split(',').filter(Boolean);
      skus.forEach((sku) => {
        const p = state.catalog.products.find((x) => x.sku === sku);
        if (!p || !p.in_stock) return;
        const ex = state.cart.find((c) => c.sku === sku);
        if (ex) ex.qty = Math.min(Math.max(1, p.stock_qty), ex.qty + 1);
        else state.cart.push({ sku, qty: 1 });
      });
      saveCart();
      renderCart();
      showToast(t('kitAddedToast').replace('{n}', skus.length));
      openOverlayEl('#cartDrawer');
      return;
    }
    const gf = e.target.closest('[data-gallery-filter]');
    if (gf) {
      state.galleryFilter = gf.dataset.galleryFilter;
      render();
      return;
    }
    const lbOpen = e.target.closest('[data-lightbox-open]');
    if (lbOpen) {
      openLightbox(Number(lbOpen.dataset.lightboxOpen));
      return;
    }
    if (e.target.closest('#lbClose')) {
      closeAll();
      return;
    }
    if (e.target.closest('#lbPrev')) {
      openLightbox(state.lightboxIdx - 1);
      return;
    }
    if (e.target.closest('#lbNext')) {
      openLightbox(state.lightboxIdx + 1);
      return;
    }
    const fc = e.target.closest('[data-faq-cat]');
    if (fc) {
      state.faqCat = fc.dataset.faqCat;
      render();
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
      history.replaceState(null, '', '#/shop');
      render();
    } else if (e.target.closest('#pdpQtyDec')) {
      const el = qs('#pdpQtyVal');
      el.textContent = Math.max(1, Number(el.textContent) - 1);
    } else if (e.target.closest('#pdpQtyInc')) {
      const el = qs('#pdpQtyVal');
      const maxQty = Number(qs('#pdpAddBtn')?.dataset.maxQty) || 99;
      el.textContent = Math.min(maxQty, Number(el.textContent) + 1);
    } else if (e.target.closest('#pdpAddBtn')) {
      addToCart(e.target.closest('#pdpAddBtn').dataset.sku, Number(qs('#pdpQtyVal')?.textContent) || 1);
    } else if (e.target.closest('#checkoutBtn')) {
      const { count, total } = cartTotals();
      if (count) showToast(t('checkoutToast').replace('{n}', count).replace('{t}', fmtEUR(total)));
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-lang-select]')) {
      setLang(e.target.value);
    } else if (e.target.id === 'pipeFilterSelect') {
      state.filters.pipe = e.target.value;
      syncHashPipe(e.target.value);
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
      qs('#contactFormStatus').innerHTML = `<div class="form-status">${esc(t('msgSent'))}</div>`;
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
  // Close menu when clicking brand wordmark or empty background inside menu drawer
  qs('.brand-center')?.addEventListener('click', () => {
    if (qs('#menuDrawer').classList.contains('is-open')) closeAll();
  });
  qs('#menuDrawer')?.addEventListener('click', (e) => {
    if (!e.target.closest('a, button, select, input, textarea, label')) {
      closeAll();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
    if (state.lightboxIdx >= 0) {
      if (e.key === 'ArrowRight') openLightbox(state.lightboxIdx + 1);
      if (e.key === 'ArrowLeft') openLightbox(state.lightboxIdx - 1);
    }
  });
  window.addEventListener('hashchange', () => {
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  fetch('./data/catalog.json?v=11')
    .then((r) => r.json())
    .then((data) => {
      state.catalog = data;
      render();
    })
    .catch((err) => {
      qs('#app').innerHTML = `<div class="page-section"><div class="empty-state">Error: ${esc(err.message)}</div></div>`;
    });
})();
