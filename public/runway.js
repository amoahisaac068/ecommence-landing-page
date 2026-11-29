(() => {
  'use strict';

  const ASSET_BASE = 'https://reel-ref-try-the-look.vercel.app/assets';
  const NATIVE_CATALOG = {
    source: 'https://nike-makknzjs.myshopify.com/pages/runway',
    looks: [
      {
        name: 'The City Edit',
        description: 'A charcoal knit and easy denim.',
        image: `${ASSET_BASE}/original-look-1.webp`,
        products: ['tatum-5-orbit-copy', 'tshirt', 'sweatshirt'],
      },
      {
        name: 'Gallery Opening',
        description: 'A clean white tee and relaxed denim.',
        image: `${ASSET_BASE}/original-look-5.webp`,
        products: ['tatum-5-orbit', 'hoodie-black', 'tshirt'],
      },
      {
        name: 'Gallery Opening',
        description: 'Olive knitwear. A grounded palette.',
        image: `${ASSET_BASE}/original-look-4.webp`,
        products: ['sweatshirt-plus', 'tatum-5-orbit', 'tshirt'],
      },
      {
        name: 'Studio Day',
        description: 'Black, white and laid-back denim.',
        image: `${ASSET_BASE}/original-look-6.webp`,
        products: ['hoodie-black', 'tatum-5-orbit-copy', 'tshirt'],
      },
      {
        name: 'Studio Day',
        description: 'Burgundy layers. A tailored perspective.',
        image: `${ASSET_BASE}/original-look-3.webp`,
        products: ['sweatshirt', 'tatum-5-orbit', 'tshirt'],
      },
      {
        name: 'Studio Day',
        description: 'A grey crew and your favourite denim.',
        image: `${ASSET_BASE}/original-look-2.webp`,
        products: ['hoodie', 'air-jordan-12-retro-copy', 'tshirt'],
      },
    ],
    items: [
      {
        id: 'tatum-5-orbit-copy',
        name: 'Air Jordan 12 Retro',
        type: 'From the original lookbook',
        price: 149.0,
        image: `${ASSET_BASE}/source-tatum-5-orbit-copy.webp`,
        sizes: ['40', '41', '42', '43', '44', '45', '46'],
        variants: [
          { id: 57015167025457, a: true, o: ['40'] },
          { id: 57015167058225, a: true, o: ['41'] },
          { id: 57015167090993, a: true, o: ['42'] },
          { id: 57015167123761, a: true, o: ['43'] },
          { id: 57015167156529, a: true, o: ['44'] },
          { id: 57015167189297, a: true, o: ['45'] },
          { id: 57015167222065, a: true, o: ['46'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy',
      },
      {
        id: 'tshirt',
        name: 'Tshirt',
        type: 'From the original lookbook',
        price: 199.0,
        image: `${ASSET_BASE}/source-tshirt.webp`,
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56835911582001, a: true, o: ['S'] },
          { id: 56835911614769, a: true, o: ['L'] },
          { id: 56835911647537, a: true, o: ['M'] },
          { id: 56835911680305, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tshirt',
      },
      {
        id: 'sweatshirt',
        name: 'Sweatshirt',
        type: 'From the original lookbook',
        price: 199.0,
        image: `${ASSET_BASE}/source-sweatshirt.webp`,
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56835806396721, a: true, o: ['S'] },
          { id: 56835806429489, a: true, o: ['L'] },
          { id: 56835806462257, a: true, o: ['M'] },
          { id: 56835806495025, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt',
      },
      {
        id: 'tatum-5-orbit',
        name: 'Tatum 5 Orbit',
        type: 'From the original lookbook',
        price: 149.0,
        image: `${ASSET_BASE}/source-tatum-5-orbit.webp`,
        sizes: ['40', '41', '42', '43', '44', '45', '46'],
        variants: [
          { id: 57015166730545, a: true, o: ['40'] },
          { id: 57015166763313, a: true, o: ['41'] },
          { id: 57015166796081, a: true, o: ['42'] },
          { id: 57015166828849, a: true, o: ['43'] },
          { id: 57015166861617, a: true, o: ['44'] },
          { id: 57015166894385, a: true, o: ['45'] },
          { id: 57015166927153, a: true, o: ['46'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tatum-5-orbit',
      },
      {
        id: 'hoodie-black',
        name: 'Hoodie Black',
        type: 'From the original lookbook',
        price: 199.0,
        image: `${ASSET_BASE}/source-hoodie-black.webp`,
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56836251681073, a: true, o: ['S'] },
          { id: 56836251713841, a: true, o: ['L'] },
          { id: 56836251746609, a: true, o: ['M'] },
          { id: 56836251779377, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/hoodie-black',
      },
      {
        id: 'sweatshirt-plus',
        name: 'Sweatshirt Plus',
        type: 'From the original lookbook',
        price: 199.0,
        image: `${ASSET_BASE}/source-sweatshirt-plus.webp`,
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56836143743281, a: true, o: ['S'] },
          { id: 56836143776049, a: true, o: ['L'] },
          { id: 56836143808817, a: true, o: ['M'] },
          { id: 56836143841585, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt-plus',
      },
      {
        id: 'hoodie',
        name: 'Hoodie',
        type: 'From the original lookbook',
        price: 199.0,
        image: `${ASSET_BASE}/source-hoodie.webp`,
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56836002185521, a: true, o: ['S'] },
          { id: 56836002218289, a: true, o: ['L'] },
          { id: 56836002251057, a: true, o: ['M'] },
          { id: 56836002283825, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/hoodie',
      },
      {
        id: 'air-jordan-12-retro-copy',
        name: 'Luka 5',
        type: 'From the original lookbook',
        price: 149.0,
        image: `${ASSET_BASE}/source-air-jordan-12-retro-copy.webp`,
        sizes: ['40', '41', '42', '43', '44', '45', '46'],
        variants: [
          { id: 57015176364337, a: true, o: ['40'] },
          { id: 57015176397105, a: true, o: ['41'] },
          { id: 57015176429873, a: true, o: ['42'] },
          { id: 57015176462641, a: true, o: ['43'] },
          { id: 57015176495409, a: true, o: ['44'] },
          { id: 57015176528177, a: true, o: ['45'] },
          { id: 57015176560945, a: true, o: ['46'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy',
      },
    ],
  };

  const BAG_STORAGE_KEY = 'runway-styling-bag-v3';
  const USD_FORMAT = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function validateCatalog(cat) {
    if (!cat || typeof cat !== 'object' || !Array.isArray(cat.items)) {
      throw new Error('The product list could not load.');
    }
    const variantMap = new Map();
    for (const item of cat.items) {
      if (
        !item ||
        typeof item.id !== 'string' ||
        typeof item.name !== 'string' ||
        typeof item.price !== 'number' ||
        !Number.isFinite(item.price) ||
        item.price < 0 ||
        !Array.isArray(item.variants)
      ) {
        throw new Error('The product list is unavailable.');
      }
      for (const v of item.variants) {
        if (
          !v ||
          !Number.isSafeInteger(v.id) ||
          typeof v.a !== 'boolean' ||
          !Array.isArray(v.o) ||
          !v.o.every((o) => typeof o === 'string')
        ) {
          throw new Error('The product list is unavailable.');
        }
        variantMap.set(v.id, { item, variant: v });
      }
    }
    return variantMap;
  }

  function createStylingBag() {
    let variantMap = null;
    try {
      variantMap = validateCatalog(NATIVE_CATALOG);
    } catch {
      variantMap = new Map();
    }

    const dialog = document.getElementById('bag-dialog');
    const openBtn = document.getElementById('open-bag');
    const closeBtn = document.getElementById('close-bag');
    const itemsContainer = document.getElementById('bag-items');
    const totalEl = document.getElementById('bag-total');
    const exportBtn = document.getElementById('export-bag');
    const statusEl = document.getElementById('bag-status');
    let toastTimer = 0;

    function loadEntries() {
      try {
        const raw = localStorage.getItem(BAG_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        const out = [];
        for (const entry of parsed) {
          if (
            entry &&
            Number.isSafeInteger(entry.id) &&
            Number.isSafeInteger(entry.quantity) &&
            entry.quantity >= 1 &&
            entry.quantity <= 20
          ) {
            out.push({ id: entry.id, quantity: entry.quantity });
          }
          if (out.length >= 50) break;
        }
        return out;
      } catch {
        return [];
      }
    }

    function saveEntries(entries) {
      try {
        localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(entries));
      } catch {
        // Ignore storage errors
      }
    }

    function showToast(text) {
      if (!statusEl) return;
      clearTimeout(toastTimer);
      statusEl.textContent = text;
      statusEl.classList.add('is-on');
      toastTimer = window.setTimeout(() => {
        statusEl.classList.remove('is-on');
      }, 2500);
    }

    function render() {
      const entries = loadEntries();
      const count = entries.reduce((sum, e) => sum + e.quantity, 0);
      document.querySelectorAll('[data-cart-count]').forEach((el) => {
        el.textContent = String(count);
      });

      if (!itemsContainer || !totalEl || !exportBtn) return;

      itemsContainer.textContent = '';

      if (entries.length === 0) {
        const emptyNote = document.createElement('p');
        emptyNote.className = 'bag-note';
        emptyNote.textContent =
          'Your styling bag is empty. Choose a size beside a piece to save it.';
        itemsContainer.appendChild(emptyNote);
        totalEl.textContent = '';
        exportBtn.disabled = true;
        return;
      }

      let subtotal = 0;
      const frag = document.createDocumentFragment();

      for (const entry of entries) {
        const match = variantMap.get(entry.id);
        if (!match) continue;
        const { item, variant } = match;
        const parsedUrl = new URL(item.url);
        if (parsedUrl.hostname !== 'nike-makknzjs.myshopify.com') {
          throw new Error('Invalid product URL.');
        }

        subtotal += item.price * entry.quantity;

        const row = document.createElement('div');
        row.className = 'bag-row';

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;
        img.width = 60;
        img.height = 80;
        img.loading = 'lazy';
        img.decoding = 'async';

        const details = document.createElement('div');
        const h3 = document.createElement('h3');
        h3.textContent = item.name;
        const meta = document.createElement('p');
        meta.textContent = `Size ${variant.o[0]} · Quantity ${entry.quantity} · ${USD_FORMAT.format(item.price)}`;
        const link = document.createElement('a');
        link.href = item.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'View original piece ↗';

        details.appendChild(h3);
        details.appendChild(meta);
        details.appendChild(link);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'bag-remove';
        removeBtn.setAttribute('aria-label', `Remove ${item.name}`);
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', () => {
          const next = loadEntries().filter((e) => e.id !== entry.id);
          saveEntries(next);
          render();
        });

        row.appendChild(img);
        row.appendChild(details);
        row.appendChild(removeBtn);
        frag.appendChild(row);
      }

      itemsContainer.appendChild(frag);
      totalEl.textContent = `Reference subtotal ${USD_FORMAT.format(subtotal)}`;
      exportBtn.disabled = false;
    }

    function add(items) {
      if (!variantMap || variantMap.size === 0) {
        variantMap = validateCatalog(NATIVE_CATALOG);
      }
      if (!Array.isArray(items) || items.length === 0) {
        throw new Error('Please choose an available size.');
      }

      const entries = loadEntries();
      for (const req of items) {
        const id = Number(req.id);
        const qty = Number(req.quantity || 1);
        const match = variantMap.get(id);
        if (!match || !match.variant.a) {
          throw new Error('Please choose an available size.');
        }
        const existing = entries.find((e) => e.id === id);
        if (existing) {
          existing.quantity = Math.min(20, existing.quantity + qty);
        } else if (entries.length < 50) {
          entries.push({ id, quantity: Math.min(20, Math.max(1, qty)) });
        }
      }

      saveEntries(entries);
      render();
      showToast(
        items.length > 1
          ? 'Look saved to your styling bag'
          : 'Piece saved to your styling bag'
      );
    }

    function exportShortlist() {
      const entries = loadEntries();
      if (entries.length === 0) return;
      const lines = [
        'RUNWAY — STYLING SHORTLIST',
        'Reference prices; no order or payment has been placed.',
        '',
      ];
      for (const entry of entries) {
        const match = variantMap.get(entry.id);
        if (!match) continue;
        const { item, variant } = match;
        lines.push(
          `${item.name} · Size ${variant.o[0]} · Quantity ${entry.quantity}\n${item.url}`
        );
      }
      const blob = new Blob([lines.join('\n\n')], {
        type: 'text/plain;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'runway-outfit-shortlist.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    if (openBtn && dialog) {
      openBtn.addEventListener('click', () => {
        render();
        if (!dialog.open) dialog.showModal();
      });
    }

    if (closeBtn && dialog) {
      closeBtn.addEventListener('click', () => {
        dialog.close();
      });
    }

    if (dialog) {
      dialog.addEventListener('click', (e) => {
        if (e.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
        if (!inside) dialog.close();
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', exportShortlist);
    }

    render();

    return { add, render };
  }

  const bag = createStylingBag();

  class RunwaySection extends HTMLElement {
    connectedCallback() {
      if (this._init) return;
      this._init = true;

      this.classList.add('rw--js');

      const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
      const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)');
      let reduced = reducedMq.matches;

      const stage = this.querySelector('[data-rw-stage]');
      const actorsEl = this.querySelector('[data-rw-actors]');
      const heroes = Array.from(this.querySelectorAll('[data-rw-hero]'));
      const ticks = Array.from(this.querySelectorAll('[data-rw-tick]'));
      const panels = Array.from(this.querySelectorAll('[data-rw-panel]'));
      const autoBtn = this.querySelector('[data-rw-auto]');
      const liveEl = this.querySelector('[data-rw-live]');
      const piecesEl = this.querySelector('[data-rw-pieces]');
      const cursorEl = this.querySelector('[data-rw-cursor]');
      const panelEl = this.querySelector('.rw__panel');
      const lb = this.querySelector('[data-rw-lb]');
      const lbStage = this.querySelector('[data-rw-lb-stage]');
      const lbKicker = this.querySelector('[data-rw-lb-kicker]');
      const lbName = this.querySelector('[data-rw-lb-name]');
      const lbClose = this.querySelector('[data-rw-zoom-close]');

      const n = heroes.length; // 6
      const N = n * Math.ceil(8 / n); // 12
      const K = 95;
      const C = 2 * Math.sqrt(K);
      const blurEnabled = this.dataset.blur !== 'false';
      const speedMs = Math.max(1000, parseInt(this.dataset.speed || '5000', 10) || 5000);
      const msgChoose = this.dataset.msgChoose || 'Pick a size for: [items]';
      const msgError =
        this.dataset.msgError || 'Couldn’t add to bag. Please try again.';
      const msgSoldout = this.dataset.msgSoldout || 'Sold out';

      // Build 12 bodies (0-5 originals, 6-11 clones)
      const origModels = Array.from(this.querySelectorAll('[data-rw-model]'));
      const bodies = [];
      for (let a = 0; a < N; a++) {
        let el;
        if (a < n) {
          el = origModels[a];
        } else {
          el = origModels[a % n].cloneNode(true);
          el.setAttribute('data-rw-clone', '');
          const img = el.querySelector('[data-model-image]');
          if (img) img.setAttribute('loading', 'lazy');
          actorsEl.appendChild(el);
        }
        bodies.push({
          el,
          idx: a % n,
          hit: el.querySelector('[data-rw-go]'),
          w: 0,
          lastBlur: -1,
        });
      }

      // Decode watcher for all model images
      const watchDecode = (img) => {
        if (!img) return;
        const mark = () => img.classList.add('is-decoded');
        if (typeof img.decode === 'function') {
          img.decode().then(mark).catch(() => {
            if (img.complete && img.naturalWidth > 0) mark();
            else img.addEventListener('load', mark, { once: true });
          });
        } else if (img.complete && img.naturalWidth > 0) {
          mark();
        } else {
          img.addEventListener('load', mark, { once: true });
        }
      };
      this.querySelectorAll('[data-model-image]').forEach(watchDecode);

      // Feet detection via 48px-wide offscreen canvas
      const probeFeet = () => {
        heroes.forEach((hero, lookIdx) => {
          const probeUrl = hero.dataset.probe;
          if (!probeUrl) return;
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => {
            try {
              if (!img.naturalWidth || !img.naturalHeight) return;
              const cw = 48;
              const ch = Math.max(
                1,
                Math.round((cw * img.naturalHeight) / img.naturalWidth)
              );
              const canvas = document.createElement('canvas');
              canvas.width = cw;
              canvas.height = ch;
              const ctx = canvas.getContext('2d');
              if (!ctx) return;
              ctx.drawImage(img, 0, 0, cw, ch);
              const data = ctx.getImageData(0, 0, cw, ch).data;
              let lastRow = ch - 1;
              let found = false;
              for (let y = ch - 1; y >= 0; y--) {
                const rowStart = y * cw * 4;
                for (let x = 0; x < cw; x++) {
                  if (data[rowStart + x * 4 + 3] > 40) {
                    lastRow = y;
                    found = true;
                    break;
                  }
                }
                if (found) break;
              }
              if (!found) return;
              const foot = clamp((ch - 1 - lastRow) / ch, 0, 0.4);
              const val = foot.toFixed(4);
              hero.style.setProperty('--rw-foot', val);
              bodies.forEach((b) => {
                if (b.idx === lookIdx) b.el.style.setProperty('--rw-foot', val);
              });
            } catch {
              // Tainted canvas keeps offset 0
            }
          };
          img.src = probeUrl;
        });
      };
      probeFeet();

      const start = reduced ? 0 : 1.15;
      let index = 0;
      let target = 0;
      let cur = -start;
      let vel = 0;
      let still = false;

      // Per-body classic mode state
      const cState = Array.from({ length: N }, (_, a) => ({
        x: a + start,
        v: 0,
        g: a + start,
        from: a + start,
        goal: a,
        trip: false,
      }));

      let W = 0;
      let H = 0;
      let fs = 1.08;
      let modelH = 560;
      let latchedVh = window.innerHeight;
      let lastWinW = window.innerWidth;
      let visible = true;
      let dragging = false;
      let zoomed = false;
      let playing = false;
      let engaged = false;
      let panelHover = false;
      let raf = 0;
      let lastNow = 0;
      let autoTimer = 0;
      let closeLbTimer = 0;
      let suppressClickUntil = 0;
      let wheelAcc = 0;
      let wheelLockUntil = 0;
      let sheetHost = null;
      let activePicker = null;
      let activePlus = null;

      const isMobile = () => window.innerWidth <= 749;
      const mode = () =>
        isMobile()
          ? this.dataset.mstyle || 'classic'
          : this.dataset.style || 'ring';

      // Initialize variants & selected state on every card
      const cardData = new WeakMap();
      const getCardInfo = (card) => {
        if (cardData.has(card)) return cardData.get(card);
        const script = card.querySelector('[data-rw-variants]');
        let variants = [];
        try {
          variants = script ? JSON.parse(script.textContent || '[]') : [];
        } catch {
          variants = [];
        }
        const info = { variants };
        cardData.set(card, info);
        return info;
      };

      const syncCardOptions = (card, markTouched) => {
        const { variants } = getCardInfo(card);
        const inputs = Array.from(card.querySelectorAll('input[data-rw-option]'));
        // Also check if picker is currently hosted in sheetHost
        const pickerEl =
          card.querySelector('[data-rw-picker]') ||
          (activePicker && activePicker._ownerCard === card ? activePicker : null);
        const optInputs =
          inputs.length > 0
            ? inputs
            : pickerEl
              ? Array.from(pickerEl.querySelectorAll('input[data-rw-option]'))
              : [];

        const selectedByPos = new Map();
        for (const inp of optInputs) {
          if (inp.checked) {
            selectedByPos.set(inp.dataset.rwOption || '0', inp.value);
          }
        }

        const selectedVal = selectedByPos.get('0');
        const matched = variants.find((v) => v.o[0] === selectedVal);

        for (const inp of optInputs) {
          const val = inp.value;
          const hasAvail = variants.some((v) => v.a && v.o[0] === val);
          const lbl = inp.nextElementSibling;
          if (lbl) lbl.classList.toggle('is-unavailable', !hasAvail);
        }

        const confirmBtn =
          card.querySelector('[data-rw-confirm]') ||
          (pickerEl ? pickerEl.querySelector('[data-rw-confirm]') : null);
        const confirmLabel = confirmBtn
          ? confirmBtn.querySelector('[data-rw-confirm-label]')
          : null;

        if (matched && matched.a) {
          card.dataset.selected = String(matched.id);
          if (confirmBtn) confirmBtn.disabled = false;
          if (confirmLabel) {
            confirmLabel.textContent = confirmLabel.dataset.add || 'Add to bag';
          }
        } else {
          delete card.dataset.selected;
          if (confirmBtn) confirmBtn.disabled = true;
          if (confirmLabel) confirmLabel.textContent = msgSoldout;
        }

        if (markTouched) {
          card.dataset.touched = '1';
        }
      };

      this.querySelectorAll('[data-rw-card]').forEach((card) => {
        const picker = card.querySelector('[data-rw-picker]');
        if (picker) picker._ownerCard = card;
        syncCardOptions(card, false);
      });

      const checkComplete = (panel) => {
        if (!panel) return;
        const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
        if (cards.length >= 2 && cards.every((c) => c.classList.contains('is-added'))) {
          panel.classList.add('is-complete');
          const msg = panel.querySelector('[data-rw-msg]');
          if (msg) msg.textContent = '';
        }
      };

      // Mobile size sheet helpers
      const ensureSheetHost = () => {
        if (sheetHost) return sheetHost;
        sheetHost = document.createElement('div');
        sheetHost.className = 'rw-sheet-host';

        const scrim = document.createElement('button');
        scrim.type = 'button';
        scrim.className = 'rw__pick-scrim';
        scrim.setAttribute('data-rw-pick-close', '');
        scrim.tabIndex = -1;
        scrim.setAttribute('aria-hidden', 'true');
        sheetHost.appendChild(scrim);

        const cs = getComputedStyle(this);
        const tokens = [
          '--rw-panel',
          '--rw-text',
          '--rw-muted',
          '--rw-line',
          '--rw-accent',
          '--rw-on-accent',
          '--rw-btn-bg',
          '--rw-btn-fg',
          '--rw-btn-radius',
          '--rw-pill-radius',
          '--rw-bar-r',
          '--rw-thumb-radius',
          '--rw-pt-size',
          '--rw-price',
          '--rw-opt',
          '--rw-ease',
          '--rw-ease-sheet',
          '--rw-ease-spring',
        ];
        tokens.forEach((t) => {
          sheetHost.style.setProperty(t, cs.getPropertyValue(t));
        });
        sheetHost.style.fontFamily = cs.fontFamily;
        sheetHost.style.color = cs.color;

        sheetHost.addEventListener('click', (e) => handleSectionClick(e));
        sheetHost.addEventListener('change', (e) => handleOptionChange(e));
        sheetHost.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            closeSheet(true);
          }
        });

        document.body.appendChild(sheetHost);
        return sheetHost;
      };

      const dockPicker = (picker) => {
        if (!picker) return;
        const card = picker._ownerCard;
        const plus = card ? card.querySelector('[data-rw-add]') : null;
        picker.hidden = true;
        if (card) {
          card.classList.remove('is-picking');
          if (!picker.parentElement || picker.parentElement !== card) {
            card.appendChild(picker);
          }
        }
        if (plus && !card.classList.contains('is-added')) {
          plus.setAttribute('aria-expanded', 'false');
        }
        if (activePicker === picker) {
          activePicker = null;
          activePlus = null;
        }
      };

      const closeSheet = (returnFocus) => {
        if (!activePicker) return;
        const plus = activePlus;
        const picker = activePicker;
        if (sheetHost) sheetHost.classList.remove('is-open');
        this.classList.remove('rw--picking');
        dockPicker(picker);
        if (returnFocus && plus) {
          plus.focus({ preventScroll: true });
        }
      };

      const closeAllPickers = () => {
        closeSheet(false);
        this.querySelectorAll('[data-rw-card]').forEach((card) => {
          const picker = card.querySelector('[data-rw-picker]');
          if (picker && !picker.hidden) dockPicker(picker);
        });
      };

      const revealCard = (card) => {
        if (!card) return;
        const list = card.closest('.rw__items');
        const behavior = reduced ? 'auto' : 'smooth';
        if (list && list.scrollWidth > list.clientWidth + 2) {
          const cRect = card.getBoundingClientRect();
          const lRect = list.getBoundingClientRect();
          list.scrollTo({
            left: list.scrollLeft + (cRect.left - lRect.left) - 20,
            behavior,
          });
        } else if (list && list.scrollHeight > list.clientHeight + 2) {
          list.scrollTo({
            top: card.offsetTop - list.offsetTop - 12,
            behavior,
          });
        } else {
          const rect = card.getBoundingClientRect();
          if (rect.top < 0 || rect.bottom > window.innerHeight - 140) {
            window.scrollBy({
              top: rect.top - 0.3 * window.innerHeight,
              behavior,
            });
          }
        }
      };

      const openPicker = (card, focusRadio) => {
        if (!card || card.classList.contains('is-added')) return;
        const picker =
          card.querySelector('[data-rw-picker]') ||
          (activePicker && activePicker._ownerCard === card ? activePicker : null);
        const plus = card.querySelector('[data-rw-add]');
        if (!picker || !plus) return;

        if (isMobile()) {
          if (activePicker && activePicker !== picker) {
            closeSheet(false);
          }
          const host = ensureSheetHost();
          picker._ownerCard = card;
          activePicker = picker;
          activePlus = plus;
          host.appendChild(picker);
          picker.hidden = false;
          card.classList.add('is-picking');
          plus.setAttribute('aria-expanded', 'true');
          this.classList.add('rw--picking');
          void host.offsetWidth;
          host.classList.add('is-open');
        } else {
          picker.hidden = false;
          card.classList.add('is-picking');
          plus.setAttribute('aria-expanded', 'true');
          revealCard(card);
        }

        if (focusRadio) {
          const checked =
            picker.querySelector('input[type="radio"]:checked') ||
            picker.querySelector('input[type="radio"]');
          if (checked) checked.focus({ preventScroll: true });
        }
      };

      // Hot linking
      const hot = (pinNum, scroll) => {
        this.querySelectorAll('.is-hot').forEach((el) => el.classList.remove('is-hot'));
        if (!pinNum) return;
        const container = zoomed ? lbStage : heroes[index];
        const pin = container
          ? container.querySelector(`[data-rw-pin="${pinNum}"]`)
          : null;
        if (pin) pin.classList.add('is-hot');
        const panel = panels[index];
        const card = panel
          ? panel.querySelector(`[data-rw-card="${pinNum}"]`)
          : null;
        if (card) {
          card.classList.add('is-hot');
          if (scroll) revealCard(card);
        }
      };

      // Autoplay & timer
      const restartBar = () => {
        clearTimeout(autoTimer);
        ticks.forEach((t) => t.classList.remove('is-run'));
        if (!playing) return;
        const activeTick = ticks[index];
        if (activeTick) {
          void activeTick.offsetWidth;
          activeTick.classList.add('is-run');
        }
        autoTimer = window.setTimeout(() => {
          if (
            playing &&
            visible &&
            !dragging &&
            !document.hidden &&
            !panelHover &&
            !zoomed &&
            !engaged
          ) {
            next();
          } else {
            restartBar();
          }
        }, speedMs);
      };

      const play = (on) => {
        playing = Boolean(on);
        this.classList.toggle('is-playing', playing);
        if (autoBtn) autoBtn.setAttribute('aria-pressed', String(playing));
        if (playing) restartBar();
        else {
          clearTimeout(autoTimer);
          ticks.forEach((t) => t.classList.remove('is-run'));
        }
      };

      const engage = () => {
        engaged = true;
        if (playing) play(false);
      };

      // Placement primitive
      const put = (s, x, bottom, scale, opacity, blur, z) => {
        if (x + (s.w * scale) / 2 < -4 || x - (s.w * scale) / 2 > W + 4) {
          opacity = 0;
        }
        s.el.style.transform = `translate3d(${x.toFixed(2)}px,${(-bottom).toFixed(2)}px,0) translateX(-50%) scale(${scale.toFixed(4)})`;
        s.el.style.opacity = opacity.toFixed(3);
        s.el.style.zIndex = String(z);
        s.el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
        s.el.style.pointerEvents = opacity < 0.5 ? 'none' : '';
        const b = blur <= 0.05 ? 0 : Math.round(blur * 10) / 10;
        if (b !== s.lastBlur) {
          s.lastBlur = b;
          s.el.style.filter = b > 0 ? `blur(${b}px)` : '';
        }
      };

      const renderAll = () => {
        if (!W || !H) return;
        const m = mode();
        const mob = isMobile();

        if (m === 'ring') {
          const cx = 0.5 * W;
          const R = (mob ? 0.72 : 0.62) * W;
          const P = (mob ? 1.9 : 1.65) * W;
          const floor = H - 34;
          const horizon = 0.36 * H;
          const stepAng = (2 * Math.PI) / N;

          for (let a = 0; a < N; a++) {
            let phi = ((a - cur) * stepAng) % (2 * Math.PI);
            if (phi <= -Math.PI) phi += 2 * Math.PI;
            if (phi > Math.PI) phi -= 2 * Math.PI;

            const zDepth = R * (1 - Math.cos(phi));
            const persp = P / (P + zDepth);
            const sl = Math.abs(phi) / stepAng;
            const scale = persp * (1 + (fs - 1) * clamp(1 - sl, 0, 1));
            const x = cx + R * Math.sin(phi) * persp;
            const feet = horizon + (floor - horizon) * persp;
            const bottom = H - feet;
            const blur = blurEnabled
              ? sl <= 1
                ? 1.8 * sl
                : Math.min(1.8 + (sl - 1) * 2, 6.5)
              : 0;
            let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
            if (still && sl < 0.02) opacity = 0;
            const z = Math.round(scale * 1000);
            put(bodies[a], x, bottom, scale, opacity, blur, z);
          }
        } else {
          const ax = mob ? 0.3 : 0.4;
          const ay = mob ? 22 : 36;
          const sx = mob ? 0.32 : 0.125;
          const sy = mob ? 22 : 58;
          const sr = 0.76;
          const ex = mob ? 0.55 : 0.38;
          const d = mob ? 4 : 5;

          for (let a = 0; a < N; a++) {
            const st = cState[a];
            let k = st.x;
            let e = -1;
            if (st.trip) {
              const span = Math.abs(st.goal - st.from);
              const u = span > 1e-6 ? Math.abs(st.x - st.from) / span : 1;
              if (st.goal > st.from) {
                if (u < 0.5) e = 2 * u * 1.4;
                else k = st.goal + 2 * (1 - u);
              } else {
                if (u < 0.5) k = st.from + 2 * u;
                else e = 2 * (1 - u) * 1.4;
              }
            } else if (k < 0) {
              e = Math.min(-k, 1.4);
            }

            if (e >= 0) {
              const x = W * (ax - ex * e);
              const bottom = ay - 22 * e;
              const scale = 1 + 0.14 * e;
              const opacity = Math.max(0, 1 - 1.05 * e);
              const blur = blurEnabled ? 4 * Math.min(e, 1) : 0;
              put(bodies[a], x, bottom, scale, opacity, blur, 1100);
            } else {
              const x = W * (ax + sx * k);
              const bottom = ay + sy * k;
              const scale = Math.pow(sr, k);
              const opacity =
                k <= d - 1
                  ? 1 - 0.13 * k
                  : Math.max(0, (1 - 0.13 * (d - 1)) * (d - k));
              const blur = blurEnabled ? Math.min(0.9 * k, 3.2) : 0;
              const z = 1000 - Math.round(10 * k);
              put(
                bodies[a],
                x,
                bottom,
                scale,
                still && Math.abs(k) < 0.02 ? 0 : opacity,
                blur,
                z
              );
            }
          }
        }
      };

      const setStill = (val) => {
        if (still === val) return;
        still = val;
        this.classList.toggle('rw--still', val);
      };

      const step = (now) => {
        if (!visible || document.hidden) {
          raf = 0;
          lastNow = 0;
          return;
        }
        const dt = lastNow ? Math.min(0.034, (now - lastNow) / 1000) : 1 / 60;
        lastNow = now;
        const m = mode();

        if (reduced) {
          cur = target;
          vel = 0;
          for (let a = 0; a < N; a++) {
            const goal = mod(a - target, N);
            cState[a].x = goal;
            cState[a].g = goal;
            cState[a].goal = goal;
            cState[a].v = 0;
            cState[a].trip = false;
          }
          if (!dragging) setStill(true);
          renderAll();
          raf = 0;
          lastNow = 0;
          return;
        }

        if (m === 'ring') {
          const h = dt / 3;
          for (let j = 0; j < 3; j++) {
            const acc = -K * (cur - target) - C * vel;
            vel += acc * h;
            cur += vel * h;
          }
          if (
            !dragging &&
            Math.abs(cur - target) <= 0.0005 &&
            Math.abs(vel) <= 0.0005
          ) {
            cur = target;
            vel = 0;
            setStill(true);
            renderAll();
            raf = 0;
            lastNow = 0;
            return;
          }
          setStill(false);
          renderAll();
          raf = requestAnimationFrame(step);
        } else {
          let moving = dragging;
          for (let a = 0; a < N; a++) {
            const st = cState[a];
            const newGoal = mod(a - target, N);
            if (Math.abs(newGoal - st.goal) > N / 2) {
              st.trip = true;
              st.from = st.x;
            }
            st.goal = newGoal;
            const tau = dragging
              ? 0.016
              : st.trip
                ? 0.1
                : 0.03 + 0.04 * Math.min(st.goal, 4);
            st.g += (st.goal - st.g) * (1 - Math.exp(-dt / tau));

            const h = dt / 3;
            for (let j = 0; j < 3; j++) {
              const acc = -K * (st.x - st.g) - C * st.v;
              st.v += acc * h;
              st.x += st.v * h;
            }

            if (st.trip && Math.abs(st.x - st.goal) < 0.02) {
              st.trip = false;
            }
            if (
              Math.abs(st.x - st.goal) > 0.0006 ||
              Math.abs(st.v) > 0.0006 ||
              Math.abs(st.g - st.goal) > 0.0006
            ) {
              moving = true;
            } else {
              st.x = st.goal;
              st.g = st.goal;
              st.v = 0;
              st.trip = false;
            }
          }
          if (!moving) {
            setStill(true);
            renderAll();
            raf = 0;
            lastNow = 0;
            return;
          }
          setStill(false);
          renderAll();
          raf = requestAnimationFrame(step);
        }
      };

      const kick = () => {
        if (!visible || document.hidden) return;
        if (!raf) {
          lastNow = 0;
          raf = requestAnimationFrame(step);
        }
      };

      const updateBodyAccessibility = () => {
        const m = mode();
        const maxVis = m === 'ring' ? 2 : 3;
        const base = Math.round(target);
        for (let a = 0; a < N; a++) {
          let k = mod(a - base, N);
          if (m === 'ring' && k > N / 2) k -= N;
          const reachable = k !== 0 && Math.abs(k) <= maxVis;
          const b = bodies[a];
          if (b.hit) b.hit.tabIndex = reachable ? 0 : -1;
          if (reachable) {
            b.el.removeAttribute('aria-hidden');
          } else {
            b.el.setAttribute('aria-hidden', 'true');
          }
        }
      };

      const openZoom = () => {
        if (zoomed) return;
        engage();
        hot(null);
        const hero = heroes[index];
        if (!hero || !lb || !lbStage) return;
        const heroFig = hero.querySelector('.rw__figure');
        const heroShadow = hero.querySelector('.rw__shadow');
        if (!heroFig) return;

        clearTimeout(closeLbTimer);
        const a = heroFig.getBoundingClientRect();

        const wrapper = document.createElement('div');
        wrapper.className = 'rw__lb-model';
        const footVal = hero.style.getPropertyValue('--rw-foot');
        if (footVal) wrapper.style.setProperty('--rw-foot', footVal);

        if (heroShadow) wrapper.appendChild(heroShadow.cloneNode(true));
        const figClone = heroFig.cloneNode(true);
        const zoomBtn = figClone.querySelector('[data-rw-zoom]');
        if (zoomBtn) zoomBtn.remove();
        figClone.querySelectorAll('.rw__pin').forEach((p) => {
          p.tabIndex = 0;
        });

        const sRect = lbStage.getBoundingClientRect();
        const h = Math.max(160, Math.min(sRect.height, sRect.width / 0.5625));
        wrapper.style.setProperty('--rw-model-h', `${Math.round(h)}px`);

        const cloneImg = figClone.querySelector('[data-model-image]');
        if (cloneImg) {
          cloneImg.setAttribute('loading', 'eager');
          cloneImg.setAttribute('sizes', `${Math.round(h * 0.5625)}px`);
          cloneImg.classList.add('is-decoded');
        }

        wrapper.appendChild(figClone);
        lbStage.textContent = '';
        lbStage.appendChild(wrapper);

        if (lbKicker) {
          lbKicker.textContent = `${lb.dataset.word || 'Look'} ${String(index + 1).padStart(2, '0')}`;
        }
        if (lbName) lbName.textContent = hero.dataset.name || '';

        zoomed = true;
        this.classList.add('rw--zoom');
        lb.setAttribute('aria-hidden', 'false');

        if (!reduced && a.height > 0) {
          const b = figClone.getBoundingClientRect();
          if (b.height > 0) {
            wrapper.style.transformOrigin = '0 100%';
            wrapper.style.transition = 'none';
            wrapper.style.transform = `translate3d(${a.left - b.left}px,${a.bottom - b.bottom}px,0) scale(${a.height / b.height})`;
            void wrapper.offsetWidth;
            wrapper.style.transition = '';
            wrapper.style.transform = '';
          }
        }

        if (lbClose) lbClose.focus({ preventScroll: true });
      };

      const closeZoom = () => {
        if (!zoomed) return;
        zoomed = false;
        hot(null);

        const wrapper = lbStage ? lbStage.querySelector('.rw__lb-model') : null;
        const figClone = wrapper ? wrapper.querySelector('.rw__figure') : null;
        const hero = heroes[index];
        const heroFig = hero ? hero.querySelector('.rw__figure') : null;

        if (!reduced && wrapper && figClone && heroFig) {
          const a = heroFig.getBoundingClientRect();
          const b = figClone.getBoundingClientRect();
          if (a.height > 0 && b.height > 0) {
            wrapper.style.transformOrigin = '0 100%';
            wrapper.style.transform = `translate3d(${a.left - b.left}px,${a.bottom - b.bottom}px,0) scale(${a.height / b.height})`;
          }
        }

        this.classList.remove('rw--zoom');
        if (lb) lb.setAttribute('aria-hidden', 'true');
        if (lb && lb.contains(document.activeElement) && stage) {
          stage.focus({ preventScroll: true });
        }

        clearTimeout(closeLbTimer);
        closeLbTimer = window.setTimeout(
          () => {
            if (!zoomed && lbStage) lbStage.textContent = '';
          },
          reduced ? 0 : 950
        );
      };

      const setIndex = (nextIdx, silent) => {
        const prevIdx = index;
        index = mod(nextIdx, n);
        kick();
        updateBodyAccessibility();

        if (silent) {
          this.style.setProperty('--rw-progress', ((index + 1) / n).toFixed(3));
          return;
        }

        closeZoom();
        if (isMobile()) closeSheet(false);

        this.style.setProperty('--rw-progress', ((index + 1) / n).toFixed(3));

        heroes.forEach((h, i) => {
          h.classList.remove('was');
          if (i === prevIdx && i !== index) h.classList.add('was');
          const active = i === index;
          h.classList.toggle('is-on', active);
          if (active) h.removeAttribute('aria-hidden');
          else h.setAttribute('aria-hidden', 'true');
          const zBtn = h.querySelector('[data-rw-zoom]');
          if (zBtn) zBtn.tabIndex = active ? 0 : -1;
        });

        if (!reduced && stage) {
          stage.classList.remove('is-sweep');
          void stage.offsetWidth;
          stage.classList.add('is-sweep');
        }

        const activeHero = heroes[index];
        if (liveEl && activeHero) {
          liveEl.textContent = activeHero.dataset.label || '';
        }

        ticks.forEach((t, i) => {
          t.setAttribute('aria-current', i === index ? 'true' : 'false');
          t.classList.toggle('is-past', i < index);
        });

        panels.forEach((p, i) => {
          p.classList.remove('is-in');
          p.hidden = i !== index;
        });
        const newPanel = panels[index];
        if (newPanel) {
          void newPanel.offsetWidth;
          newPanel.classList.add('is-in');
          const tpl = newPanel.querySelector('template[data-rw-pieces-text]');
          if (piecesEl && tpl) {
            piecesEl.textContent = tpl.content.textContent || tpl.innerHTML;
            piecesEl.classList.remove('is-swap');
            void piecesEl.offsetWidth;
            piecesEl.classList.add('is-swap');
          }
        }

        hot(null);
        if (playing) restartBar();
      };

      const moveTo = (T) => {
        target = T;
        setStill(false);
        setIndex(T, false);
      };

      const next = () => moveTo(Math.round(target) + 1);
      const prev = () => moveTo(Math.round(target) - 1);
      const go = (i) => {
        let d = mod(i - index, n);
        if (d > n / 2) d -= n;
        moveTo(Math.round(target) + d);
      };

      const dragUnit = () => {
        const m = mode();
        const mob = isMobile();
        if (m === 'ring') return Math.max(mob ? 90 : 120, 0.3 * W);
        return Math.max(90, W * (mob ? 0.32 : 0.125) * 1.6);
      };

      const measure = () => {
        const curW = window.innerWidth;
        const curH = window.innerHeight;
        if (curW !== lastWinW || Math.abs(curH - latchedVh) >= 160) {
          latchedVh = curH;
          lastWinW = curW;
        }

        let frameH;
        if (!isMobile()) {
          let headerH = 0;
          document
            .querySelectorAll(
              '.shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar'
            )
            .forEach((el) => {
              if (el.contains(this)) return;
              if (getComputedStyle(el).display === 'none') return;
              headerH += el.offsetHeight;
            });
          frameH = Math.max(380, curH - headerH);
        } else {
          const pct = clamp(parseFloat(this.dataset.mheightVh || '109') || 109, 50, 120);
          frameH = Math.round((latchedVh * pct) / 100);
        }
        this.style.setProperty('--rw-frame-h', `${frameH}px`);

        if (!stage) return;
        const rect = stage.getBoundingClientRect();
        W = rect.width;
        H = rect.height;

        const m = mode();
        const mob = isMobile();
        fs = m === 'ring' ? 1.08 : 1;
        this.style.setProperty('--rw-fs', String(fs));

        if (m === 'ring') {
          modelH = Math.max(200, Math.round((H - 34 - 18) / 1.08));
        } else {
          modelH = Math.max(200, Math.round(H - (mob ? 24 : 36) - 18));
        }
        stage.style.setProperty('--rw-model-h', `${modelH}px`);

        const hx = m === 'ring' ? 0.5 * W : (mob ? 0.3 : 0.4) * W;
        const hy = m === 'ring' ? 34 : mob ? 22 : 36;
        stage.style.setProperty('--rw-hx', `${hx}px`);
        stage.style.setProperty('--rw-hy', `${hy}px`);
        this.style.setProperty(
          '--rw-ax',
          `${W > 0 ? ((hx / W) * 100).toFixed(3) : '40'}%`
        );

        bodies.forEach((b) => {
          b.w = b.el.offsetWidth || modelH * 0.5625;
        });

        if (!mob && activePicker) {
          closeSheet(false);
        }

        updateBodyAccessibility();
        renderAll();
      };

      // Custom cursor (desktop hover:hover & pointer:fine only)
      let cursorRaf = 0;
      let cursorX = 0;
      let cursorY = 0;
      let cursorTx = 0;
      let cursorTy = 0;

      const updateCursorLoop = () => {
        const f = reduced ? 1 : 0.18;
        cursorX += (cursorTx - cursorX) * f;
        cursorY += (cursorTy - cursorY) * f;
        if (cursorEl) {
          cursorEl.style.transform = `translate3d(${cursorX.toFixed(2)}px,${cursorY.toFixed(2)}px,0)`;
        }
        if (Math.hypot(cursorTx - cursorX, cursorTy - cursorY) < 0.2) {
          cursorX = cursorTx;
          cursorY = cursorTy;
          if (cursorEl) {
            cursorEl.style.transform = `translate3d(${cursorX.toFixed(2)}px,${cursorY.toFixed(2)}px,0)`;
          }
          cursorRaf = 0;
          return;
        }
        cursorRaf = requestAnimationFrame(updateCursorLoop);
      };

      if (hoverMq.matches && cursorEl && stage) {
        this.classList.add('rw--cursor');
      } else if (cursorEl) {
        cursorEl.remove();
      }

      const updateCursorState = (e) => {
        if (!cursorEl || !this.classList.contains('rw--cursor') || !stage) return;
        if (e.pointerType !== 'mouse') return;
        const rect = stage.getBoundingClientRect();
        cursorTx = e.clientX - rect.left;
        cursorTy = e.clientY - rect.top;
        if (!cursorEl.classList.contains('is-on')) {
          cursorX = cursorTx;
          cursorY = cursorTy;
          cursorEl.style.transform = `translate3d(${cursorX}px,${cursorY}px,0)`;
          cursorEl.classList.add('is-on');
        } else if (!cursorRaf) {
          cursorRaf = requestAnimationFrame(updateCursorLoop);
        }

        const t = e.target;
        const isLink = Boolean(
          !dragging &&
            t instanceof Element &&
            (t.closest('.rw__pin') || t.closest('.rw__hit'))
        );
        const isView = Boolean(
          !dragging &&
            !isLink &&
            t instanceof Element &&
            t.closest('.rw__hero.is-on .rw__zoom')
        );
        cursorEl.classList.toggle('is-link', isLink);
        cursorEl.classList.toggle('is-view', isView);
      };

      // Stage pointer drag / swipe
      let ptrId = null;
      let startX = 0;
      let startY = 0;
      let startTarget = 0;
      let gestureDecided = false;
      let gestureAbandoned = false;
      let samples = [];

      const onPointerDown = (e) => {
        if (!stage) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (ptrId !== null) return;
        ptrId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        startTarget = target;
        gestureDecided = false;
        gestureAbandoned = false;
        samples = [{ x: e.clientX, time: performance.now() }];
      };

      const onPointerMove = (e) => {
        updateCursorState(e);
        if (ptrId !== e.pointerId || gestureAbandoned) return;
        if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
          onPointerUp(e);
          return;
        }
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!gestureDecided) {
          if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
            gestureAbandoned = true;
            ptrId = null;
            return;
          }
          if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
            gestureDecided = true;
            dragging = true;
            this.classList.add('is-dragging');
            try {
              stage.setPointerCapture(e.pointerId);
            } catch {
              // Ignore
            }
          } else {
            return;
          }
        }

        const now = performance.now();
        samples.push({ x: e.clientX, time: now });
        if (samples.length > 6) samples.shift();

        target = startTarget - dx / dragUnit();
        setStill(false);
        kick();
      };

      const onPointerUp = (e) => {
        if (ptrId !== e.pointerId) return;
        const wasDragging = dragging;
        const dx = e.clientX - startX;
        ptrId = null;
        dragging = false;
        this.classList.remove('is-dragging');
        try {
          if (stage && stage.hasPointerCapture(e.pointerId)) {
            stage.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Ignore
        }

        if (!wasDragging) return;
        suppressClickUntil = performance.now() + 60;

        const first = samples[0] || { x: startX, time: performance.now() };
        const last = samples[samples.length - 1] || first;
        const dtMs = last.time - first.time;
        const vx = dtMs > 0 ? (last.x - first.x) / dtMs : 0;
        const sign = -1;
        const from = Math.round(startTarget);

        if (isMobile()) {
          if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
            moveTo(from + sign * (dx > 0 ? 1 : -1));
          } else {
            moveTo(from);
          }
        } else {
          const u = dragUnit();
          let i = Math.round(target + (sign * vx * 160) / u);
          if (i === from && Math.abs(vx) > 0.3) {
            i = from + sign * (vx > 0 ? 1 : -1);
          }
          i = clamp(i, from - 2, from + 2);
          moveTo(i);
        }
      };

      const onStageLeave = () => {
        if (cursorEl) {
          cursorEl.classList.remove('is-on', 'is-link', 'is-view');
        }
      };

      // Trackpad horizontal wheel
      const onWheel = (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        const now = performance.now();
        if (now < wheelLockUntil) return;
        wheelAcc += e.deltaX;
        if (Math.abs(wheelAcc) > 45) {
          if (wheelAcc > 0) next();
          else prev();
          wheelAcc = 0;
          wheelLockUntil = now + 520;
        }
      };

      // Option change handler (shared by section & mobile sheet host)
      const handleOptionChange = (e) => {
        const inp = e.target;
        if (!(inp instanceof HTMLInputElement) || !inp.hasAttribute('data-rw-option')) {
          return;
        }
        const picker = inp.closest('[data-rw-picker]');
        const card =
          inp.closest('[data-rw-card]') || (picker ? picker._ownerCard : null);
        if (!card) return;
        engage();
        syncCardOptions(card, true);
      };

      // Single-piece add
      const addSingleCard = (card) => {
        if (
          !card ||
          card.classList.contains('is-added') ||
          card.classList.contains('is-loading')
        ) {
          return;
        }
        const panel = card.closest('[data-rw-panel]');
        const msgEl = panel ? panel.querySelector('[data-rw-msg]') : null;
        if (msgEl) msgEl.textContent = '';

        const variantId = Number(card.dataset.selected);
        if (!Number.isSafeInteger(variantId)) {
          if (msgEl) msgEl.textContent = msgError;
          return;
        }

        card.dataset.touched = '1';
        card.classList.add('is-loading');

        try {
          bag.add([{ id: variantId, quantity: 1 }]);
          card.classList.remove('is-loading');
          card.classList.add('is-added');
          const plus = card.querySelector('[data-rw-add]');
          if (plus) {
            plus.setAttribute(
              'aria-label',
              plus.dataset.addedLabel || 'Added to bag'
            );
            plus.removeAttribute('aria-expanded');
          }
          const picker =
            card.querySelector('[data-rw-picker]') ||
            (activePicker && activePicker._ownerCard === card ? activePicker : null);
          if (picker === activePicker) {
            closeSheet(false);
          } else if (picker) {
            dockPicker(picker);
          }
          if (isMobile() && !reduced && typeof navigator.vibrate === 'function') {
            navigator.vibrate(12);
          }
          checkComplete(panel);
        } catch (err) {
          card.classList.remove('is-loading');
          if (msgEl) {
            msgEl.textContent =
              err instanceof Error && err.message ? err.message : msgError;
          }
        }
      };

      // Add full look
      const addFullLook = (panel, ctaBtn) => {
        if (
          !panel ||
          panel.classList.contains('is-complete') ||
          ctaBtn.classList.contains('is-loading')
        ) {
          return;
        }
        const msgEl = panel.querySelector('[data-rw-msg]');
        if (msgEl) msgEl.textContent = '';

        const cards = Array.from(panel.querySelectorAll('[data-rw-card]')).filter(
          (c) => !c.classList.contains('is-added')
        );
        const ready = [];
        const pending = [];

        for (const c of cards) {
          const confirmBtn = c.querySelector('[data-rw-confirm]');
          if (confirmBtn && confirmBtn.disabled) continue;
          if (c.dataset.touched === '1' && c.dataset.selected) {
            ready.push(c);
          } else {
            pending.push(c);
          }
        }

        if (ready.length > 0) {
          ctaBtn.classList.add('is-loading');
          ready.forEach((c) => c.classList.add('is-loading'));
          try {
            const items = ready.map((c) => ({
              id: Number(c.dataset.selected),
              quantity: 1,
            }));
            bag.add(items);
            ready.forEach((c) => {
              c.classList.remove('is-loading');
              c.classList.add('is-added');
              const plus = c.querySelector('[data-rw-add]');
              if (plus) {
                plus.setAttribute(
                  'aria-label',
                  plus.dataset.addedLabel || 'Added to bag'
                );
                plus.removeAttribute('aria-expanded');
              }
              const p = c.querySelector('[data-rw-picker]');
              if (p) dockPicker(p);
            });
            if (isMobile() && !reduced && typeof navigator.vibrate === 'function') {
              navigator.vibrate(12);
            }
          } catch (err) {
            ready.forEach((c) => c.classList.remove('is-loading'));
            if (msgEl) {
              msgEl.textContent =
                err instanceof Error && err.message ? err.message : msgError;
            }
          } finally {
            ctaBtn.classList.remove('is-loading');
          }
        }

        if (pending.length > 0) {
          if (isMobile()) {
            openPicker(pending[0], false);
          } else {
            pending.forEach((c) => openPicker(c, false));
          }
          revealCard(pending[0]);
          if (msgEl) {
            const names = pending.map((c) => c.dataset.title || '').join(', ');
            msgEl.textContent = msgChoose.replace('[items]', names);
          }
        }

        checkComplete(panel);
      };

      // Delegated click router (strict priority order per Section 9.2)
      const handleSectionClick = (e) => {
        if (performance.now() < suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        const t = e.target;
        if (!(t instanceof Element)) return;

        // 1. pick-close
        if (t.closest('[data-rw-pick-close]')) {
          closeSheet(true);
          return;
        }

        // 2. popup close button
        if (t.closest('[data-rw-zoom-close]')) {
          closeZoom();
          return;
        }

        // 3. click on popup backdrop or popup stage beside the model
        if (zoomed && lbStage) {
          if (t === lb || t === lbStage) {
            closeZoom();
            return;
          }
        }

        // 4. [data-rw-zoom] opens the popup
        if (t.closest('[data-rw-zoom]')) {
          openZoom();
          return;
        }

        // 5. next
        if (t.closest('[data-rw-next]')) {
          next();
          return;
        }

        // 6. prev
        if (t.closest('[data-rw-prev]')) {
          prev();
          return;
        }

        // 7. tick: go(i)
        const tickBtn = t.closest('[data-rw-tick]');
        if (tickBtn) {
          go(parseInt(tickBtn.dataset.rwTick || '0', 10));
          return;
        }

        // 8. autoplay toggle
        if (t.closest('[data-rw-auto]')) {
          if (!playing) engaged = false;
          play(!playing);
          return;
        }

        // 9. pin: engage, then hot(n, true)
        const pinBtn = t.closest('[data-rw-pin]');
        if (pinBtn) {
          engage();
          hot(pinBtn.dataset.rwPin, true);
          return;
        }

        // 10. queue body [data-rw-go]
        const goBtn = t.closest('[data-rw-go]');
        if (goBtn) {
          const modelEl = goBtn.closest('[data-rw-model]');
          const bodyIdx = bodies.findIndex((b) => b.el === modelEl);
          if (bodyIdx >= 0) {
            const base = Math.round(target);
            let k = mod(bodyIdx - base, N);
            if (mode() === 'ring' && k > N / 2) k -= N;
            if (k === 0) {
              openZoom();
            } else if (Math.abs(k) < 6) {
              moveTo(base + k);
            }
          }
          return;
        }

        // 11. size confirm
        const confirmBtn = t.closest('[data-rw-confirm]');
        if (confirmBtn) {
          const picker = confirmBtn.closest('[data-rw-picker]');
          const card =
            confirmBtn.closest('[data-rw-card]') ||
            (picker ? picker._ownerCard : null);
          if (card) addSingleCard(card);
          return;
        }

        // 12. plus button
        const plusBtn = t.closest('[data-rw-add]');
        if (plusBtn) {
          const card = plusBtn.closest('[data-rw-card]');
          if (!card || card.classList.contains('is-added')) return;
          const picker =
            card.querySelector('[data-rw-picker]') ||
            (activePicker && activePicker._ownerCard === card ? activePicker : null);
          if (picker && !picker.hidden) {
            if (isMobile()) closeSheet(true);
            else dockPicker(picker);
          } else {
            openPicker(card, true);
          }
          return;
        }

        // 13. add full look
        const allBtn = t.closest('[data-rw-all]');
        if (allBtn) {
          const panel = allBtn.closest('[data-rw-panel]');
          addFullLook(panel, allBtn);
        }
      };

      // Capture-phase click suppressor after drag
      const onCaptureClick = (e) => {
        if (performance.now() < suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      };

      const onKeyDown = (e) => {
        if (e.key === 'Escape') {
          if (activePicker) {
            e.preventDefault();
            closeSheet(true);
            return;
          }
          if (zoomed) {
            e.preventDefault();
            closeZoom();
            return;
          }
        }
        if (stage && (e.target === stage || stage.contains(e.target))) {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            next();
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prev();
          }
        }
      };

      // Panel hover & engage listeners
      const onPanelEnter = (e) => {
        if (e.pointerType === 'mouse') panelHover = true;
      };
      const onPanelLeave = (e) => {
        if (e.pointerType === 'mouse') {
          panelHover = false;
          if (playing) restartBar();
        }
      };
      const onPanelClick = (e) => {
        if (
          e.target instanceof Element &&
          e.target.closest('button, a, input, select, label')
        ) {
          engage();
        }
      };
      const onPanelPointerOver = (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target instanceof Element ? e.target.closest('[data-rw-card]') : null;
        if (card) hot(card.dataset.rwCard, false);
      };
      const onPanelPointerOut = (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target instanceof Element ? e.target.closest('[data-rw-card]') : null;
        if (card && (!e.relatedTarget || !card.contains(e.relatedTarget))) {
          hot(null);
        }
      };

      // Resize / Visibility / Intersection observers
      let resizeTimer = 0;
      const onWinResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(measure, 120);
      };

      const onDocVisibility = () => {
        if (!document.hidden) {
          kick();
          if (playing) restartBar();
        }
      };

      const onReducedChange = (e) => {
        reduced = e.matches;
        if (reduced && playing) play(false);
        kick();
      };

      const visObs = new IntersectionObserver(
        (entries) => {
          visible = entries.some((en) => en.isIntersecting);
          if (visible) {
            kick();
            if (playing) restartBar();
          }
        },
        { threshold: 0 }
      );
      visObs.observe(this);

      const revealObs = new IntersectionObserver(
        (entries) => {
          if (entries.some((en) => en.isIntersecting)) {
            revealObs.disconnect();
            if (reduced) {
              this.classList.add('is-revealed');
            } else {
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  this.classList.add('is-revealed');
                });
              });
            }
          }
        },
        { threshold: 0, rootMargin: '0px 0px -22% 0px' }
      );
      if (reduced) {
        this.classList.add('is-revealed');
      } else {
        revealObs.observe(this);
      }

      const stageObs = new ResizeObserver(() => measure());
      if (stage) stageObs.observe(stage);

      // Attach listeners
      this.addEventListener('click', onCaptureClick, true);
      this.addEventListener('click', handleSectionClick);
      this.addEventListener('change', handleOptionChange);
      this.addEventListener('keydown', onKeyDown);
      if (stage) {
        stage.addEventListener('pointerdown', onPointerDown);
        stage.addEventListener('pointermove', onPointerMove);
        stage.addEventListener('pointerup', onPointerUp);
        stage.addEventListener('pointercancel', onPointerUp);
        stage.addEventListener('pointerleave', onStageLeave);
        stage.addEventListener('wheel', onWheel, { passive: false });
      }
      if (panelEl) {
        panelEl.addEventListener('pointerenter', onPanelEnter);
        panelEl.addEventListener('pointerleave', onPanelLeave);
        panelEl.addEventListener('click', onPanelClick);
        panelEl.addEventListener('pointerover', onPanelPointerOver);
        panelEl.addEventListener('pointerout', onPanelPointerOut);
      }
      window.addEventListener('resize', onWinResize);
      document.addEventListener('visibilitychange', onDocVisibility);
      reducedMq.addEventListener('change', onReducedChange);

      // Initial layout & silent look 0
      measure();
      setIndex(0, true);
      if (this.dataset.autoplay === 'true' && !reduced) {
        play(true);
      }

      // Teardown hook for disconnectedCallback
      this._cleanup = () => {
        cancelAnimationFrame(raf);
        cancelAnimationFrame(cursorRaf);
        clearTimeout(autoTimer);
        clearTimeout(closeLbTimer);
        clearTimeout(resizeTimer);
        visObs.disconnect();
        revealObs.disconnect();
        stageObs.disconnect();
        window.removeEventListener('resize', onWinResize);
        document.removeEventListener('visibilitychange', onDocVisibility);
        reducedMq.removeEventListener('change', onReducedChange);
        closeAllPickers();
        if (sheetHost) {
          sheetHost.remove();
          sheetHost = null;
        }
      };
    }

    disconnectedCallback() {
      if (this._cleanup) {
        this._cleanup();
        this._cleanup = null;
      }
      this._init = false;
    }
  }

  if (!customElements.get('runway-section')) {
    customElements.define('runway-section', RunwaySection);
  }
})();
