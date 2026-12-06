  // Scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('in'), (i % 4) * 90);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Count-up stats
  const counter = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || '';
      const t0 = performance.now(), dur = 1400;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1), v = end * (1 - Math.pow(1 - p, 3));
        el.textContent = (dec ? v.toFixed(dec) : Math.round(v).toLocaleString()) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counter.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => counter.observe(el));

  // Before/after slider
  const range = document.getElementById('baRange'), before = document.getElementById('before'), handle = document.getElementById('handle');
  if (range) range.addEventListener('input', () => {
    before.style.clipPath = `inset(0 ${100 - range.value}% 0 0)`;
    handle.style.left = range.value + '%';
  });

  // Tile spotlight
  document.querySelectorAll('.tile').forEach(t => t.addEventListener('mousemove', e => {
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    t.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));

  // Contact form (demo: no backend yet)
  const form = document.getElementById('quoteForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const card = form.closest('.form-card');
    const name = (form.elements.name.value || '').trim().split(' ')[0];
    if (name) card.querySelector('.success h2').textContent = `Thanks, ${name}!`;
    card.classList.add('sent');
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // "Open now" indicator (Mon–Fri 7–5, Sat 8–12)
  const openEl = document.getElementById('openNow');
  if (openEl) {
    const d = new Date(), day = d.getDay(), h = d.getHours() + d.getMinutes() / 60;
    const open = (day >= 1 && day <= 5 && h >= 7 && h < 17) || (day === 6 && h >= 8 && h < 12);
    openEl.textContent = open ? 'Open now' : 'Closed now · leave a message';
    if (!open) openEl.style.color = '#9a9ea6';
  }

  // Mobile menu
  const menuBtn = document.querySelector('.menu-btn');
  if (menuBtn) menuBtn.addEventListener('click', () => {
    const nav = menuBtn.closest('.nav'), open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
