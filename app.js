/* ==========================================================================
   AURAA STUDIO — Interactive Storefront & Price Calculator Engine
   Owner: Supreeth A | Jayanagar 3rd Block, Bengaluru | +91 91642 54411
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = '919164254411';

  /* ---------- Bilingual EN / KN Dictionary ---------- */
  const i18n = {
    en: {
      heroPill: 'Now Launching • Jayanagar 3rd Block, Bengaluru',
      heroTitle: 'Your Photo. <span class="gold-text">Your God.</span><br>Your Wall.',
      heroLead:
        'Museum-grade UV Canvas, crystal-clear Acrylic Prints, Nail-Free Photo Tiles, Name Plates, Tiles & Carpet Prints — crafted in-house on our MAXJET Flatbed UV Printer with delivery across Bengaluru & Karnataka.',
      ctaOrder: 'Order on WhatsApp',
      ctaCalc: 'Calculate Instant Price',
      collectionsEyebrow: 'Curated Studio Collections',
      collectionsTitle: 'Crafted for <span class="gold-text">Pooja Rooms, Homes & Brands</span>',
      calcEyebrow: 'Live Price Estimator',
      calcTitle: 'Instant <span class="gold-text">Size & Price</span> Calculator',
    },
    kn: {
      heroPill: 'ಈಗ ಲಾಂಚ್ ಆಗಿದೆ • ಜಯನಗರ 3ನೇ ಬ್ಲಾಕ್, ಬೆಂಗಳೂರು',
      heroTitle: 'ನಿಮ್ಮ ಫೋಟೋ. <span class="gold-text">ನಿಮ್ಮ ದೇವರು.</span><br>ನಿಮ್ಮ ಗೋಡೆ.',
      heroLead:
        'MAXJET UV ಫ್ಲಾಟ್‌ಬೆಡ್ ಪ್ರಿಂಟರ್‌ನಲ್ಲಿ ತಯಾರಿಸಿದ ಪ್ರೀಮಿಯಂ UV ಕ್ಯಾನ್ವಾಸ್, ಅಕ್ರಿಲಿಕ್ ಪ್ರಿಂಟ್, ಫೋಟೋ ಟೈಲ್ಸ್, ನೇಮ್ ಪ್ಲೇಟ್ ಮತ್ತು ಕಾರ್ಪೆಟ್ ಪ್ರಿಂಟ್‌ಗಳು — ಬೆಂಗಳೂರು ಮತ್ತು ಕರ್ನಾಟಕದಾದ್ಯಂತ ಡೆಲಿವರಿ.',
      ctaOrder: 'WhatsApp ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ',
      ctaCalc: 'ಬೆಲೆ ಲೆಕ್ಕ ಹಾಕಿ',
      collectionsEyebrow: 'ವಿಶೇಷ ಸಂಗ್ರಹಗಳು',
      collectionsTitle: 'ಪೂಜಾ ಕೊಠಡಿ, ಮನೆ ಮತ್ತು <span class="gold-text">ವ್ಯಾಪಾರಕ್ಕಾಗಿ</span>',
      calcEyebrow: 'ತಕ್ಷಣದ ಬೆಲೆ ಅಂದಾಜು',
      calcTitle: 'ಗಾತ್ರ ಮತ್ತು <span class="gold-text">ಬೆಲೆ ಕ್ಯಾಲ್ಕುಲೇಟರ್</span>',
    },
  };

  let currentLang = 'en';
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'kn' : 'en';
      langToggle.textContent = currentLang === 'en' ? 'ಕನ್ನಡ' : 'English';
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (i18n[currentLang][key]) {
          el.innerHTML = i18n[currentLang][key];
        }
      });
    });
  }

  /* ---------- Scroll Progress Bar ---------- */
  const progressBar = document.getElementById('scroll-progress');
  const updateProgress = () => {
    if (!progressBar) return;
    const scrolled = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (scrolled / max) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- Subtle Gold Particle Canvas ---------- */
  const canvas = document.getElementById('gold-particles');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.32 - 0.08,
      a: Math.random() * 0.55 + 0.18,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -6) {
          p.y = canvas.height + 6;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -6) p.x = canvas.width + 6;
        if (p.x > canvas.width + 6) p.x = -6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(223, 190, 94, ${p.a})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    draw();
  }

  /* ---------- Scroll Reveal Observer ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* ---------- Animated KPI Counters ---------- */
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const start = performance.now();
        const dur = 1150;
        const tick = (now) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${prefix}${Math.round(target * eased).toLocaleString('en-IN')}${suffix}`;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.35 }
  );
  document.querySelectorAll('[data-target]').forEach((el) => counterObserver.observe(el));

  /* ---------- Hero 3D Tilt ---------- */
  const heroFrame = document.querySelector('.hero-frame');
  if (heroFrame && window.matchMedia('(pointer: fine)').matches) {
    heroFrame.addEventListener('mousemove', (e) => {
      const rect = heroFrame.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroFrame.style.transform = `perspective(1100px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    heroFrame.addEventListener('mouseleave', () => {
      heroFrame.style.transform = 'perspective(1100px) rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ---------- Category Filter Tabs ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      productCards.forEach((card) => {
        const match = cat === 'all' || card.dataset.category.includes(cat);
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ---------- Lightbox Modal (<dialog>) ---------- */
  const lightbox = document.getElementById('product-lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbTitle = document.getElementById('lb-title');
  const lbDesc = document.getElementById('lb-desc');
  const lbPrice = document.getElementById('lb-price');
  const lbWa = document.getElementById('lb-wa');

  document.querySelectorAll('.product-media, [data-preview-btn]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const card = trigger.closest('.product-card');
      if (!card || !lightbox) return;
      const img = card.querySelector('img');
      const title = card.querySelector('.product-title').textContent;
      const desc = card.querySelector('.product-desc').textContent;
      const price = card.querySelector('.price-tag strong').textContent;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbTitle.textContent = title;
      lbDesc.textContent = desc;
      lbPrice.textContent = price;
      const msg = encodeURIComponent(
        `Namaste Auraa Studio! I am interested in: ${title} (${price}). Please share available sizes and preview details.`
      );
      lbWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
      lightbox.showModal();
    });
  });

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.close();
    });
    const closeBtn = lightbox.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.addEventListener('click', () => lightbox.close());
  }

  /* ---------- UV Gloss vs. Matte Canvas Comparison Slider ---------- */
  const compareRange = document.getElementById('compare-range');
  const compareGloss = document.querySelector('.compare-gloss');
  const compareHandle = document.querySelector('.compare-handle');
  if (compareRange && compareGloss && compareHandle) {
    const syncSlider = () => {
      const val = compareRange.value;
      compareGloss.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
      compareHandle.style.left = `${val}%`;
    };
    compareRange.addEventListener('input', syncSlider);
    syncSlider();
  }

  /* ---------- Live Price Calculator & WhatsApp Builder ---------- */
  const CATALOG = {
    acrylic: {
      label: 'UV Acrylic Print (Gloss)',
      rateSqFt: 650,
      mrpMult: 1.55,
      presets: [
        { label: '8 × 12"', w: 8, h: 12, price: 599, mrp: 999 },
        { label: '12 × 18"', w: 12, h: 18, price: 999, mrp: 1599 },
        { label: '18 × 24"', w: 18, h: 24, price: 1799, mrp: 2699 },
        { label: '20 × 30"', w: 20, h: 30, price: 2499, mrp: 3699 },
        { label: '24 × 36"', w: 24, h: 36, price: 3499, mrp: 4999 },
      ],
    },
    canvas: {
      label: 'Ultra View UV Canvas (Framed)',
      rateSqFt: 550,
      mrpMult: 1.48,
      presets: [
        { label: '12 × 18"', w: 12, h: 18, price: 1299, mrp: 1899 },
        { label: '18 × 24"', w: 18, h: 24, price: 1999, mrp: 2799 },
        { label: '24 × 36"', w: 24, h: 36, price: 3299, mrp: 4499 },
        { label: '36 × 48"', w: 36, h: 48, price: 5499, mrp: 7499 },
      ],
    },
    tiles: {
      label: 'Stickable Photo Tiles (8×8")',
      rateSqFt: 600,
      mrpMult: 1.6,
      presets: [
        { label: 'Set of 4', w: 16, h: 16, price: 1499, mrp: 2396 },
        { label: 'Set of 6', w: 24, h: 16, price: 1999, mrp: 3594 },
        { label: 'Set of 9', w: 24, h: 24, price: 2799, mrp: 5391 },
        { label: 'Set of 16', w: 32, h: 32, price: 4499, mrp: 9584 },
      ],
    },
    nameplate: {
      label: 'Door Name Plate (Kannada/English)',
      rateSqFt: 750,
      mrpMult: 1.5,
      presets: [
        { label: '12 × 6"', w: 12, h: 6, price: 999, mrp: 1499 },
        { label: '18 × 8"', w: 18, h: 8, price: 1699, mrp: 2499 },
        { label: '24 × 10"', w: 24, h: 10, price: 2499, mrp: 3699 },
      ],
    },
    custom: {
      label: 'Tile / Glass / Wood / Carpet Print',
      rateSqFt: 450,
      mrpMult: 1.44,
      presets: [
        { label: '12 × 12"', w: 12, h: 12, price: 450, mrp: 650 },
        { label: '24 × 18"', w: 24, h: 18, price: 1350, mrp: 1950 },
        { label: '36 × 24"', w: 36, h: 24, price: 2700, mrp: 3900 },
        { label: '48 × 36"', w: 48, h: 36, price: 5400, mrp: 7800 },
      ],
    },
  };

  const productSelect = document.getElementById('calc-product');
  const sizeChipsWrap = document.getElementById('size-chips');
  const customWInput = document.getElementById('calc-w');
  const customHInput = document.getElementById('calc-h');
  const citySelect = document.getElementById('calc-city');
  const addonBoxes = document.querySelectorAll('.addon-check');
  const mockup = document.getElementById('preview-mockup');

  const outProduct = document.getElementById('out-product');
  const outSize = document.getElementById('out-size');
  const outArea = document.getElementById('out-area');
  const outDelivery = document.getElementById('out-delivery');
  const outMrp = document.getElementById('out-mrp');
  const outOffer = document.getElementById('out-offer');
  const outAdvance = document.getElementById('out-advance');
  const calcWaBtn = document.getElementById('calc-wa-btn');

  let activePresetIdx = 1;
  let usingCustom = false;

  const renderSizeChips = () => {
    if (!productSelect || !sizeChipsWrap) return;
    const prod = CATALOG[productSelect.value];
    if (activePresetIdx >= prod.presets.length) activePresetIdx = 0;
    sizeChipsWrap.innerHTML = '';

    prod.presets.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `size-chip${!usingCustom && idx === activePresetIdx ? ' is-active' : ''}`;
      btn.textContent = p.label;
      btn.addEventListener('click', () => {
        usingCustom = false;
        activePresetIdx = idx;
        if (customWInput) customWInput.value = p.w;
        if (customHInput) customHInput.value = p.h;
        renderSizeChips();
        updateCalc();
      });
      sizeChipsWrap.appendChild(btn);
    });
  };

  const updateCalc = () => {
    if (!productSelect) return;
    const prod = CATALOG[productSelect.value];
    const preset = prod.presets[activePresetIdx] || prod.presets[0];

    let w = usingCustom ? Math.max(4, Number(customWInput?.value) || preset.w) : preset.w;
    let h = usingCustom ? Math.max(4, Number(customHInput?.value) || preset.h) : preset.h;
    const sqFt = Math.max(0.5, (w * h) / 144);

    let baseOffer = usingCustom ? Math.round((sqFt * prod.rateSqFt) / 10) * 10 : preset.price;
    let baseMrp = usingCustom ? Math.round((baseOffer * prod.mrpMult) / 10) * 10 : preset.mrp;

    let addonTotal = 0;
    let addonNames = [];
    let hasLed = false;

    addonBoxes.forEach((box) => {
      if (!box.checked) return;
      const val = Number(box.dataset.price || 0);
      const name = box.dataset.name || '';
      if (name.includes('LED')) hasLed = true;
      // Free AI restoration on orders >= ₹1,999
      if (name.includes('AI Photo Restoration') && baseOffer >= 1999) {
        addonNames.push(`${name} (FREE)`);
      } else {
        addonTotal += val;
        addonNames.push(name);
      }
    });

    const totalOffer = baseOffer + addonTotal;
    const totalMrp = baseMrp + addonTotal;
    const advance = Math.ceil(totalOffer * 0.5);
    const city = citySelect ? citySelect.value : 'Bengaluru (24–48 hrs)';
    const sizeLabel = usingCustom ? `${w}" × ${h}" (Custom)` : preset.label;

    if (outProduct) outProduct.textContent = prod.label;
    if (outSize) outSize.textContent = sizeLabel;
    if (outArea) outArea.textContent = `${sqFt.toFixed(2)} sq. ft.`;
    if (outDelivery) outDelivery.textContent = city;
    if (outMrp) outMrp.textContent = `₹${totalMrp.toLocaleString('en-IN')}`;
    if (outOffer) outOffer.textContent = `₹${totalOffer.toLocaleString('en-IN')}`;
    if (outAdvance) {
      outAdvance.textContent = `50% Advance to start: ₹${advance.toLocaleString('en-IN')} • Free preview before printing`;
    }

    // Dynamic mockup aspect ratio
    if (mockup) {
      const ratio = w / h;
      const maxW = 210;
      const maxH = 148;
      let mw = maxW;
      let mh = mw / ratio;
      if (mh > maxH) {
        mh = maxH;
        mw = mh * ratio;
      }
      mockup.style.width = `${Math.max(66, Math.round(mw))}px`;
      mockup.style.height = `${Math.max(54, Math.round(mh))}px`;
      mockup.textContent = `${sizeLabel}`;
      mockup.classList.toggle('has-led', hasLed);
    }

    // Build pre-filled WhatsApp message
    if (calcWaBtn) {
      const lines = [
        'Namaste Auraa Studio! I would like to order:',
        `• Product: ${prod.label}`,
        `• Size: ${sizeLabel} (${sqFt.toFixed(2)} sq. ft.)`,
        addonNames.length ? `• Add-ons: ${addonNames.join(', ')}` : '',
        `• Delivery City: ${city}`,
        `• Estimated Price: ₹${totalOffer.toLocaleString('en-IN')} (50% Advance: ₹${advance.toLocaleString('en-IN')})`,
        'Please share preview & UPI details.',
      ]
        .filter(Boolean)
        .join('\n');
      calcWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
    }
  };

  if (productSelect) {
    productSelect.addEventListener('change', () => {
      usingCustom = false;
      activePresetIdx = 0;
      renderSizeChips();
      const first = CATALOG[productSelect.value].presets[0];
      if (customWInput) customWInput.value = first.w;
      if (customHInput) customHInput.value = first.h;
      updateCalc();
    });
  }

  [customWInput, customHInput].forEach((inp) => {
    if (!inp) return;
    inp.addEventListener('input', () => {
      usingCustom = true;
      renderSizeChips();
      updateCalc();
    });
  });

  if (citySelect) citySelect.addEventListener('change', updateCalc);
  addonBoxes.forEach((box) => box.addEventListener('change', updateCalc));

  renderSizeChips();
  updateCalc();
})();
