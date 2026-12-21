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
    { threshold: 0.01 }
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

  /* ---------- Interactive Vastu & Divine Vibes Guide ---------- */
  const VASTU_DATA = {
    northeast: {
      title: 'North-East (Ishanya) — Divine Grace & Peace',
      desc: 'The holiest corner of any home or pooja room. Place serene, luminous devotional art that radiates clarity, spiritual calm, and morning positivity.',
      art: 'Lord Shiva (Kedarnath), Tirupati Balaji, Jagannath, Sacred Lotus',
      material: 'Glossy UV Acrylic + Warm Backlit LED Halo Frame',
    },
    north: {
      title: 'North — Prosperity, Wealth & Career Flow',
      desc: 'Ruled by Kubera & Lakshmi energy. Choose bright water, lotus, and golden abundance imagery to invite smooth financial growth and opportunities.',
      art: 'Goddess Mahalakshmi, Flowing Lotus Pond, Gold-Leaf Triptych',
      material: '3mm–5mm Glossy UV Acrylic with Brass Standoff Studs',
    },
    east: {
      title: 'East — Health, Vitality & Rising Energy',
      desc: 'Capture the first rays of Surya energy with uplifting temple sunrises, sacred nature, and harmonious dharmic scenes.',
      art: 'Kedarnath Sunrise, Hampi Stone Chariot, Sri Rama Darbar',
      material: 'Ultra View UV Canvas (Siddeshwara Antique Gold Frame)',
    },
    southwest: {
      title: 'South-West — Family Stability & Bonding',
      desc: 'The anchor zone of the home. Ideal for multi-generational family portraits, wedding memories, and grounded mountain or temple heritage art.',
      art: 'Traditional Family Portrait, Wedding Canvas, 9-Tile Photo Wall',
      material: 'Framed UV Canvas or Nail-Free Stickable Photo Tiles',
    },
    southeast: {
      title: 'South-East (Agni) — Kitchen & Warm Vitality',
      desc: 'Keep cooking and dining zones bright, spotless, and auspicious with waterproof, heat-safe botanical and Annapoorna-inspired tile art.',
      art: 'Botanical Jasmine Tile Mural, Auspicious Rangoli & Deepam',
      material: 'Direct MAXJET UV Printed Ceramic Backsplash Tiles',
    },
    entrance: {
      title: 'Main Door / Entrance — Auspicious Welcome',
      desc: 'Create an unmistakable divine first impression with a crisp Kannada or English name plate paired with Lord Ganesha blessings.',
      art: 'Lord Ganesha Blessing, Layered Emerald & Gold Name Plate',
      material: 'Weatherproof Layered Acrylic with Brass Studs / LED Halo',
    },
  };

  const vastuBtns = document.querySelectorAll('.vastu-btn');
  const vastuTitle = document.getElementById('vastu-title');
  const vastuDesc = document.getElementById('vastu-desc');
  const vastuArt = document.getElementById('vastu-art');
  const vastuMat = document.getElementById('vastu-mat');
  const vastuWa = document.getElementById('vastu-wa');

  vastuBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = VASTU_DATA[btn.dataset.vastu];
      if (!info) return;
      vastuBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (vastuTitle) vastuTitle.textContent = info.title;
      if (vastuDesc) vastuDesc.textContent = info.desc;
      if (vastuArt) vastuArt.textContent = info.art;
      if (vastuMat) vastuMat.textContent = info.material;
      if (vastuWa) {
        const msg = encodeURIComponent(
          `Namaste Auraa Studio! I am looking for Vastu-aligned wall art for: ${info.title}. Recommended: ${info.art} (${info.material}). Please share matching designs & free preview!`
        );
        vastuWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
      }
    });
  });

  /* ---------- Gallery Multi-Select Pre-Order Tray -> WhatsApp ---------- */
  const selectedDesigns = new Map();
  const preorderTray = document.getElementById('preorder-tray');
  const trayCount = document.getElementById('tray-count');
  const trayWa = document.getElementById('tray-wa');
  const trayClear = document.getElementById('tray-clear');

  const syncPreorderTray = () => {
    if (!preorderTray || !trayCount || !trayWa) return;
    const count = selectedDesigns.size;
    preorderTray.classList.toggle('is-visible', count > 0);
    trayCount.textContent = `${count} Design${count === 1 ? '' : 's'} Selected`;
    if (count > 0) {
      const list = Array.from(selectedDesigns.values())
        .map((item, i) => `${i + 1}. ${item.title} (${item.cat})`)
        .join('\n');
      const msg = [
        'Namaste Auraa Studio! I selected these designs from your Gallery to pre-order / customize:',
        '',
        list,
        '',
        'Please share sizes, customization options & preview details.',
      ].join('\n');
      trayWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }
  };

  document.querySelectorAll('.gallery-piece').forEach((piece, idx) => {
    const title = piece.querySelector('strong')?.textContent || `Design ${idx + 1}`;
    const cat = piece.querySelector('span')?.textContent || 'Gallery';
    const selBtn = document.createElement('button');
    selBtn.type = 'button';
    selBtn.className = 'gallery-select-btn';
    selBtn.textContent = '+ Select';
    selBtn.setAttribute('aria-label', `Select ${title} for pre-order`);
    selBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = `${idx}-${title}`;
      if (selectedDesigns.has(key)) {
        selectedDesigns.delete(key);
        piece.classList.remove('is-selected');
        selBtn.textContent = '+ Select';
      } else {
        selectedDesigns.set(key, { title, cat });
        piece.classList.add('is-selected');
        selBtn.textContent = '✓ Selected';
      }
      syncPreorderTray();
    });
    piece.appendChild(selBtn);
  });

  if (trayClear) {
    trayClear.addEventListener('click', () => {
      selectedDesigns.clear();
      document.querySelectorAll('.gallery-piece.is-selected').forEach((p) => {
        p.classList.remove('is-selected');
        const b = p.querySelector('.gallery-select-btn');
        if (b) b.textContent = '+ Select';
      });
      syncPreorderTray();
    });
  }

  /* ---------- Pure Zero-Price Gallery Filter Tabs ---------- */
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryPieces = document.querySelectorAll('.gallery-piece');
  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.gfilter;
      galleryFilterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      galleryPieces.forEach((piece) => {
        const match = cat === 'all' || piece.dataset.gcat.includes(cat);
        piece.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ---------- 3D Universe Warp Starfield + Shooting Comets ---------- */
  const uniCanvas = document.getElementById('universe-canvas');
  if (uniCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = uniCanvas.getContext('2d');
    let cw = 0;
    let ch = 0;
    let mx = 0;
    let my = 0;

    const sizeUni = () => {
      cw = uniCanvas.width = uniCanvas.parentElement.offsetWidth || window.innerWidth;
      ch = uniCanvas.height = uniCanvas.parentElement.offsetHeight || window.innerHeight;
    };
    sizeUni();
    window.addEventListener('resize', sizeUni);

    const heroEl = uniCanvas.parentElement;
    heroEl.addEventListener('mousemove', (e) => {
      const r = heroEl.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });

    const STAR_COUNT = 220;
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: (Math.random() - 0.5) * 1800,
      y: (Math.random() - 0.5) * 1200,
      z: Math.random() * 1400 + 80,
      color:
        Math.random() > 0.72
          ? '246, 231, 184'
          : Math.random() > 0.45
          ? '167, 243, 208'
          : '219, 234, 254',
    }));

    const comets = [];
    const spawnComet = () => {
      comets.push({
        x: Math.random() * cw * 0.9,
        y: Math.random() * ch * 0.35,
        vx: 7 + Math.random() * 5,
        vy: 3.5 + Math.random() * 3,
        life: 0,
        maxLife: 48 + Math.random() * 26,
      });
    };
    setInterval(() => {
      if (comets.length < 3) spawnComet();
    }, 2200);
    spawnComet();

    const tickUni = () => {
      ctx.clearRect(0, 0, cw, ch);
      const cx = cw * 0.5 - mx * 48;
      const cy = ch * 0.5 - my * 36;

      for (const s of stars) {
        s.z -= 2.9;
        if (s.z <= 20) {
          s.x = (Math.random() - 0.5) * 1800;
          s.y = (Math.random() - 0.5) * 1200;
          s.z = 1400;
        }
        const k = 320 / s.z;
        const sx = cx + s.x * k;
        const sy = cy + s.y * k;
        if (sx < -20 || sx > cw + 20 || sy < -20 || sy > ch + 20) continue;

        const size = Math.max(0.55, (1 - s.z / 1400) * 3.1);
        const alpha = Math.min(1, (1 - s.z / 1400) * 1.15);

        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${alpha})`;
        ctx.fill();

        if (size > 1.8) {
          ctx.beginPath();
          ctx.arc(sx, sy, size * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.color}, ${alpha * 0.16})`;
          ctx.fill();
        }
      }

      // Shooting golden comets
      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.x += c.vx;
        c.y += c.vy;
        c.life += 1;
        const fade = 1 - c.life / c.maxLife;
        const tailX = c.x - c.vx * 11;
        const tailY = c.y - c.vy * 11;
        const grad = ctx.createLinearGradient(tailX, tailY, c.x, c.y);
        grad.addColorStop(0, 'rgba(212, 175, 55, 0)');
        grad.addColorStop(1, `rgba(246, 231, 184, ${fade * 0.95})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(c.x, c.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(c.x, c.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 224, ${fade})`;
        ctx.fill();
        if (c.life >= c.maxLife) comets.splice(i, 1);
      }

      requestAnimationFrame(tickUni);
    };
    tickUni();
  }

  /* ---------- 3D Raindrop Photo Cascade ---------- */
  const rainStage = document.getElementById('rain-stage');
  if (rainStage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const rainImages = [
      { src: 'assets/meta-tirupati-balaji.webp', title: 'Sri Venkateswara (Tirupati Balaji)', cat: 'Sanatana Dharma' },
      { src: 'assets/meta-ganesha.webp', title: 'Sri Maha Ganesha Lotus Throne', cat: 'Sanatana Dharma' },
      { src: 'assets/meta-jagannath-puri.webp', title: 'Balabhadra, Subhadra & Jagannath (Verified Puri Order)', cat: 'Puri Dham' },
      { src: 'assets/meta-7-horses-vastu.webp', title: '7 Running White Horses (Vastu Sunrise)', cat: 'Bestseller' },
      { src: 'assets/meta-pichwai-kamadhenu.webp', title: 'Pichwai Kamadhenu & Sacred Lotus', cat: 'Traditional Art' },
      { src: 'assets/meta-madhubani-peacock.webp', title: 'Madhubani Peacocks & Tree of Life', cat: 'Folk Heritage' },
      { src: 'assets/meta-radha-krishna.webp', title: 'Divine Radha Krishna Twilight', cat: 'Vrindavan Art' },
      { src: 'assets/meta-hampi-chariot.webp', title: 'Hampi Stone Chariot Golden Hour', cat: 'Karnataka Heritage' },
      { src: 'assets/meta-hanuman.webp', title: 'Sri Hanuman Himalayan Sunrise', cat: 'Sanatana Dharma' },
      { src: 'assets/meta-mahalakshmi.webp', title: 'Sri Mahalakshmi Divine Lotus', cat: 'Sanatana Dharma' },
      { src: 'assets/meta-mysuru-palace.webp', title: 'Mysuru Palace Royal Illumination', cat: 'Karnataka Heritage' },
      { src: 'assets/meta-ganga-aarti.webp', title: 'Kashi Ganga Aarti', cat: 'Sacred Bharat' },
      { src: 'assets/meta-traditional-family.webp', title: 'Traditional South Indian Family', cat: 'Family Portraits' },
      { src: 'assets/meta-ram-mandir.webp', title: 'Sri Ram Mandir, Ayodhya', cat: 'Sacred Temples' },
      { src: 'assets/meta-murugan.webp', title: 'Sri Murugan & Sacred Peacock', cat: 'Sanatana Dharma' },
      { src: 'assets/meta-durga-maa.webp', title: 'Sri Durga Maa Divine Glory', cat: 'Sanatana Dharma' },
      { src: 'assets/meta-chamundeshwari.webp', title: 'Sri Chamundeshwari Devi', cat: 'Karnataka Pride' },
      { src: 'assets/meta-murdeshwar.webp', title: 'Murdeshwar Shiva & Gopuram', cat: 'Karnataka Pride' },
      { src: 'assets/meta-diwali-diyas.webp', title: 'Sacred Diyas & Marigold Rangoli', cat: 'Festivals' },
      { src: 'assets/sd-kedarnath-sunrise.jpg', title: 'Kedarnath Dham Golden Sunrise', cat: 'Sacred Temples' },
      { src: 'assets/gallery-shiva.jpg', title: 'Cosmic Shiva UV Acrylic', cat: 'Sanatana Dharma' },
      { src: 'assets/gallery-lotus-triptych.jpg', title: 'Sacred Lotus 3-Panel Triptych', cat: 'Temple & Nature Art' },
      { src: 'assets/gallery-abstract-gold.jpg', title: 'Emerald & Molten Gold Fluid Acrylic', cat: 'Modern Home Decor' },
      { src: 'assets/gallery-tile-mural.jpg', title: 'UV Printed Ceramic Tile Mural', cat: 'Tile Printing' },
      { src: 'assets/gallery-carpet-art.jpg', title: 'Custom Ornamental Carpet Print', cat: 'Carpet Printing' },
      { src: 'assets/studio-pooja.jpg', title: 'Backlit Pooja Room Sanctuary', cat: 'Devotional Acrylic' },
      { src: 'assets/studio-nameplate.jpg', title: 'Emerald & Gold Door Name Plate', cat: 'Name Plates' },
      { src: 'assets/studio-corporate.jpg', title: 'Beveled Acrylic Corporate Awards', cat: 'Corporate B2B' },
      { src: 'assets/gallery-wall.jpg', title: 'Nail-Free 9-Piece Photo Tile Wall', cat: 'Photo Tiles' },
      { src: 'assets/hero-livingroom.jpg', title: 'Luxury Living Room Gallery Wall', cat: 'Signature Set' },
      { src: 'assets/uv-process.jpg', title: 'MAXJET UV LED Live Curing', cat: 'In-House Studio' },
      { src: 'assets/auraa-launch-poster.jpg', title: 'Jagannath, Lakshmi & Family Wall', cat: 'Auraa Launch' },
    ];

    const dropCount = window.innerWidth < 720 ? 9 : 16;
    for (let i = 0; i < dropCount; i++) {
      const item = rainImages[i % rainImages.length];
      const drop = document.createElement('button');
      drop.type = 'button';
      drop.className = 'rain-drop';
      drop.setAttribute('aria-label', `Preview ${item.title}`);

      const leftPct = ((i + 0.5) / dropCount) * 96 + (Math.random() * 4 - 2);
      const widthPx = Math.round(62 + Math.random() * 54);
      const zPx = Math.round(-220 + Math.random() * 340);
      const durSec = (8.5 + Math.random() * 7.5).toFixed(2);
      const delaySec = (-Math.random() * 14).toFixed(2);
      const driftPx = Math.round(-36 + Math.random() * 72);
      const op = zPx < -90 ? 0.42 : zPx < 30 ? 0.68 : 0.9;
      const blurPx = zPx < -120 ? '1.6px' : '0px';
      const streakPx = Math.round(60 + Math.random() * 85);

      drop.style.left = `${leftPct}%`;
      drop.style.setProperty('--w', `${widthPx}px`);
      drop.style.setProperty('--z', `${zPx}px`);
      drop.style.setProperty('--dur', `${durSec}s`);
      drop.style.setProperty('--delay', `${delaySec}s`);
      drop.style.setProperty('--drift', `${driftPx}px`);
      drop.style.setProperty('--op', `${op}`);
      drop.style.setProperty('--blur', blurPx);
      drop.style.setProperty('--streak', `${streakPx}px`);
      drop.style.setProperty('--rx0', `${Math.round(12 + Math.random() * 24)}deg`);
      drop.style.setProperty('--ry0', `${Math.round(-30 + Math.random() * 60)}deg`);
      drop.style.setProperty('--rz0', `${Math.round(-12 + Math.random() * 24)}deg`);
      drop.style.setProperty('--rx1', `${Math.round(-20 + Math.random() * 20)}deg`);
      drop.style.setProperty('--ry1', `${Math.round(-28 + Math.random() * 56)}deg`);
      drop.style.setProperty('--rz1', `${Math.round(-10 + Math.random() * 20)}deg`);
      drop.style.setProperty('--rx2', `${Math.round(18 + Math.random() * 22)}deg`);
      drop.style.setProperty('--ry2', `${Math.round(-32 + Math.random() * 64)}deg`);
      drop.style.setProperty('--rz2', `${Math.round(-12 + Math.random() * 24)}deg`);

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title;
      img.loading = 'eager';
      drop.appendChild(img);

      drop.addEventListener('click', () => openGalleryLightbox(item.src, item.title, item.cat));
      rainStage.appendChild(drop);
    }
  }

  /* ---------- Lightbox Modal (<dialog>) ---------- */
  const lightbox = document.getElementById('product-lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbTitle = document.getElementById('lb-title');
  const lbDesc = document.getElementById('lb-desc');
  const lbPrice = document.getElementById('lb-price');
  const lbWa = document.getElementById('lb-wa');
  const lbMat = document.getElementById('lb-material');
  const lbSize = document.getElementById('lb-size');
  const lbFinish = document.getElementById('lb-finish');
  const lbQty = document.getElementById('lb-qty');
  const lbBulkTier = document.getElementById('lb-bulk-tier');

  let activeLbTitle = '';
  let activeLbCat = '';

  const syncLbWhatsApp = () => {
    if (!lbWa || !activeLbTitle) return;
    const mat = lbMat?.value || 'UV Acrylic Print';
    const size = lbSize?.value || '12 × 18"';
    const finish = lbFinish?.value || 'Standard Finish';
    const qty = Math.max(1, Number(lbQty?.value) || 1);

    let tier = 'Retail Order • Free preview before printing';
    if (qty >= 200) tier = '🏭 Factory Bulk Tier (200+ pcs) — Maximum Wholesale Rate!';
    else if (qty >= 50) tier = '🏢 Wholesale Tier (50–199 pcs) — 25–30% Bulk Discount!';
    else if (qty >= 10) tier = '🎁 Group / Event Tier (10–49 pcs) — 15–20% Bulk Discount!';
    if (lbBulkTier) lbBulkTier.textContent = tier;

    const msg = [
      `Namaste Auraa Studio! I want to order / customize:`,
      `• Artwork: ${activeLbTitle} (${activeLbCat})`,
      `• Material: ${mat}`,
      `• Size: ${size}`,
      `• Finish / Frame: ${finish}`,
      `• Quantity: ${qty} pc${qty === 1 ? '' : 's'}${qty >= 10 ? ' (BULK QUOTE)' : ''}`,
      'Please share exact quote & free preview.',
    ].join('\n');
    lbWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  [lbMat, lbSize, lbFinish, lbQty].forEach((el) => {
    if (el) el.addEventListener('change', syncLbWhatsApp);
    if (el && el.tagName === 'INPUT') el.addEventListener('input', syncLbWhatsApp);
  });

  function openGalleryLightbox(src, title, category) {
    if (!lightbox) return;
    activeLbTitle = title;
    activeLbCat = category;
    lbImg.src = src;
    lbImg.alt = title;
    lbTitle.textContent = title;
    lbDesc.textContent = `${category} • Choose your print material, size, finish & quantity (single or bulk 10–500+ pcs).`;
    lbPrice.textContent = '';
    if (lbQty) lbQty.value = '1';
    syncLbWhatsApp();
    lightbox.showModal();
  }

  document.querySelectorAll('.gallery-piece').forEach((piece) => {
    piece.addEventListener('click', () => {
      const img = piece.querySelector('img');
      const title = piece.querySelector('strong')?.textContent || 'Auraa Studio Artwork';
      const cat = piece.querySelector('span')?.textContent || 'Gallery Inspiration';
      openGalleryLightbox(img.src, title, cat);
    });
  });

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
      rateSqFt: 800,
      mrpMult: 1.44,
      presets: [
        { label: '12 × 12"', w: 12, h: 12, price: 800, mrp: 1150 },
        { label: '24 × 18"', w: 24, h: 18, price: 2400, mrp: 3450 },
        { label: '36 × 24"', w: 36, h: 24, price: 4800, mrp: 6900 },
        { label: '48 × 36"', w: 48, h: 36, price: 9600, mrp: 13800 },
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
