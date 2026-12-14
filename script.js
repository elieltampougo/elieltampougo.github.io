/* Eliel Tampougo · vitrine immersive */
(() => {
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TOUCH = matchMedia('(hover: none), (pointer: coarse)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Données ---------- */
  const FEED = [
    { src: 'images/marques/marques_01.jpg', tag: 'Proposition', text: 'Une bière bien fraîche, au cœur de la fête.' },
    { src: 'images/concepts/concepts_01.jpg', tag: 'Concept', text: 'Nafa : le karité raconté comme un mariage.' },
    { src: 'images/sport/sport_02.jpg', tag: 'Proposition · création perso', text: 'Un match pensé comme une partie d’échecs.' },
    { src: 'images/marques/marques_03.jpg', tag: 'Proposition', text: 'Des pneus en héros, prêts pour la route.' },
    { src: 'images/concepts/concepts_09.jpg', tag: 'Concept', text: 'Faso Tourisme : l’envie de partir.' },
    { src: 'images/sensibilisation/sensibilisation_05.jpg', tag: 'Prévention', text: 'Don de sang : un message qui reste.' },
    { src: 'images/marques/marques_04.jpg', tag: 'Proposition', text: 'Le coton du Burkina, doux et blanc.' },
    { src: 'images/concepts/concepts_05.jpg', tag: 'Concept', text: 'Luma Optique : une marque imaginée de A à Z.' },
  ];

  const VIDEOS = [
    { src: 'videos/le_tableau.mp4', poster: 'videos/le_tableau.jpg', title: 'Le Tableau', text: 'Une petite fille qui ne voyait plus le tableau. Un film pour un opticien.', tag: 'Proposition' },
    { src: 'videos/premier_geste.mp4', poster: 'videos/premier_geste.jpg', title: 'Le premier geste', text: 'Le premier verre d’eau du matin, de la source à la terrasse.', tag: 'Proposition' },
    { src: 'videos/les_pierres.mp4', poster: 'videos/les_pierres.jpg', title: 'Les pierres', text: 'Un récit biblique en animation : la femme et les pierres (Jean 8).', tag: 'Animation' },
    { src: 'videos/faso_futur.mp4', poster: 'videos/faso_futur.jpg', title: 'Faso Futur · épisode 7', text: 'Épisode 7, « Les pierres qui parlent » : une série pour donner envie de découvrir le Burkina.', tag: 'Série' },
  ];

  const N = { marques: 11, concepts: 12, sport: 3, sensibilisation: 8, conseils: 4 };
  const CATS = [
    { key: 'marques', name: 'Marques', sub: 'Propositions créées pour de vraies marques, à titre d’exemple.', badge: 'Proposition' },
    { key: 'concepts', name: 'Concepts', sub: 'Nafa, Luma Optique, Faso Tourisme : des marques imaginées.', badge: 'Concept' },
    { key: 'sport', name: 'Sport', sub: 'Affiches de match, créations personnelles.', badge: 'Proposition · création perso' },
    { key: 'sensibilisation', name: 'Prévention', sub: 'Sécurité pendant les fêtes, don de sang.', badge: 'Prévention' },
    { key: 'conseils', name: 'Ma page', sub: 'Conseils pratiques et foi, chaque semaine.', badge: 'Ma page' },
  ];

  /* ---------- Construction du DOM ---------- */
  const track = $('#feed-track'), dots = $('#feed-dots');
  FEED.forEach((it, i) => {
    const s = document.createElement('div');
    s.className = 'phone__slide';
    s.style.top = `${i * 100}%`;
    const lz = i > 1 ? 'loading="lazy"' : '';
    s.innerHTML = `<img class="bg" src="${it.src}" alt="" aria-hidden="true" width="860" height="1075" ${lz}><img class="fg" src="${it.src}" alt="${it.text} (${it.tag})" width="860" height="1075" ${lz}>`;
    track.appendChild(s);
    dots.appendChild(document.createElement('i'));
  });
  $('#feed-n').textContent = String(FEED.length).padStart(2, '0');

  const vrow = $('#videos-row');
  VIDEOS.forEach(v => {
    const c = document.createElement('article');
    c.className = 'vcard';
    c.innerHTML = `
      <div class="vcard__frame">
        <video src="${v.src}" poster="${v.poster}" muted loop playsinline preload="metadata" aria-label="${v.title}"></video>
        <button class="vcard__sound" type="button" aria-pressed="false">Son coupé</button>
        <span class="vcard__bar"></span>
      </div>
      <span class="vcard__tag">${v.tag}</span>
      <h3>${v.title}</h3><p>${v.text}</p>`;
    vrow.appendChild(c);
  });
  $('#videos-note').textContent = 'Les films « Le Tableau » et « Le premier geste » sont des propositions créées à titre d’exemple. Ils n’ont pas été commandés par ces marques, et la fin avec leur logo a été retirée.';

  const gtrack = $('#gallery-track'), legend = $('#gallery-legend');
  // Bande : une sélection courte. Visionneuse : les 38.
  const PICK = { marques: [1, 2, 3, 4, 6], concepts: [2, 4, 5, 9, 11], sport: [2], sensibilisation: [2, 5, 6], conseils: [1] };
  const ALT_DESC = {
    'marques_01': 'Affiche publicitaire boisson rafraîchissante « Fraîche comme il faut » (proposition)',
    'marques_02': 'Affiche publicitaire lait de karité au collagène (proposition)',
    'marques_03': 'Affiche publicitaire pneus moto et vélo « Taillés pour nos routes » (proposition)',
    'marques_04': 'Affiche publicitaire coton du Burkina Faso « Doux, blanc, burkinabè » (proposition)',
    'marques_06': 'Affiche publicitaire économie d’énergie « Éteignez, économisez » (proposition)',
    'concepts_02': 'Concept Nafa (marque imaginée) : beurre de karité « Le secret, c’est ça »',
    'concepts_04': 'Concept Nafa (marque imaginée) : coffret karité « Pour tous tes jours J »',
    'concepts_05': 'Concept Luma Optique (marque imaginée) : « Voyez la vie en grand »',
    'concepts_09': 'Concept Faso Tourisme (marque imaginée) : « Vivez le Faso »',
    'concepts_11': 'Concept Faso Tourisme (marque imaginée) : « Face à face avec la nature »',
    'sport_02': 'Affiche jour de match pensée comme une partie d’échecs (création perso)',
    'sensibilisation_02': 'Affiche prévention routière pendant les fêtes « La rue est leur terrain de jeu »',
    'sensibilisation_05': 'Affiche sensibilisation don de sang « Elle l’a dessiné quand même »',
    'sensibilisation_06': 'Affiche sensibilisation don de sang « Le jour où un inconnu l’a sauvé »',
    'conseils_01': 'Visuel « Votre communication du mois, réglée » (création perso)',
  };
  const ALL = [];
  CATS.forEach(cat => {
    for (let i = 1; i <= N[cat.key]; i++) {
      const id = `${cat.key}_${String(i).padStart(2, '0')}`;
      const src = `images/${cat.key}/${id}.jpg`;
      const alt = ALT_DESC[id] || `${cat.name} · visuel ${i} (${cat.badge.toLowerCase()}) par Eliel Tampougo`;
      ALL.push({ src, alt, cat: cat.key, i });
    }
  });
  CATS.forEach(cat => {
    const h = document.createElement('div');
    h.className = 'gcat'; h.dataset.cat = cat.key;
    h.innerHTML = `<b>${cat.name}</b><span>${cat.sub}</span>`;
    gtrack.appendChild(h);
    const l = document.createElement('span');
    l.textContent = cat.name; l.dataset.cat = cat.key;
    legend.appendChild(l);
    PICK[cat.key].forEach(i => {
      const idx = ALL.findIndex(a => a.cat === cat.key && a.i === i), it = ALL[idx];
      const b = document.createElement('button');
      b.className = 'gitem'; b.type = 'button'; b.dataset.cat = cat.key; b.dataset.idx = idx;
      b.setAttribute('aria-label', `Agrandir : ${it.alt}`);
      b.innerHTML = `<img src="${it.src}" alt="${it.alt}" width="860" height="1075" loading="lazy"><span class="gitem__badge">${cat.badge}</span>`;
      gtrack.appendChild(b);
    });
  });
  const more = document.createElement('button');
  more.className = 'gmore'; more.type = 'button'; more.dataset.idx = 0;
  more.innerHTML = `Voir les ${ALL.length} réalisations<small>En plein écran, une par une</small>`;
  gtrack.appendChild(more);

  /* ---------- Visionneuse ---------- */
  const lb = $('#lightbox'), lbImg = $('#lightbox-img'), lbCap = $('#lightbox-cap');
  let cur = 0, lastFocus = null;
  const show = i => { cur = (i + ALL.length) % ALL.length; lbImg.src = ALL[cur].src; lbImg.alt = ALL[cur].alt; lbCap.textContent = `${ALL[cur].alt} · ${cur + 1} / ${ALL.length}`; };
  const open = i => { lastFocus = document.activeElement; show(i); lb.hidden = false; lenis && lenis.stop(); $('.lightbox__close').focus(); };
  const close = () => { lb.hidden = true; lenis && lenis.start(); lastFocus && lastFocus.focus(); };
  gtrack.addEventListener('click', e => { const b = e.target.closest('.gitem, .gmore'); if (b) open(+b.dataset.idx); });
  $('.lightbox__close').onclick = close;
  $('.lightbox__prev').onclick = () => show(cur - 1);
  $('.lightbox__next').onclick = () => show(cur + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(cur + 1);
    if (e.key === 'ArrowLeft') show(cur - 1);
  });
  let tx = null;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (tx == null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); tx = null; });

  /* ---------- Vidéos : lecture à l'écran, son au toucher ---------- */
  const vids = $$('.vcard video');
  const io = new IntersectionObserver(es => es.forEach(en => {
    const v = en.target;
    if (en.isIntersecting && en.intersectionRatio > .55) v.play().catch(() => {}); else v.pause();
  }), { threshold: [0, .55, 1] });
  vids.forEach(v => {
    io.observe(v);
    const card = v.closest('.vcard'), btn = $('.vcard__sound', card), bar = $('.vcard__bar', card);
    const toggle = () => {
      const on = v.muted;
      vids.forEach(o => { if (o !== v) { o.muted = true; const b = $('.vcard__sound', o.closest('.vcard')); b.classList.remove('on'); b.textContent = 'Son coupé'; b.setAttribute('aria-pressed', 'false'); } });
      v.muted = !on; btn.classList.toggle('on', on); btn.textContent = on ? 'Son activé' : 'Son coupé'; btn.setAttribute('aria-pressed', String(on));
      if (on) { v.currentTime = 0; v.play().catch(() => {}); }
    };
    btn.addEventListener('click', e => { e.stopPropagation(); toggle(); });
    v.addEventListener('click', toggle);
    v.addEventListener('timeupdate', () => { bar.style.width = `${(v.currentTime / (v.duration || 1)) * 100}%`; });
  });

  /* ---------- Sans animation ---------- */
  let lenis = null;
  const finishLoader = () => { document.body.classList.remove('is-loading'); $('.loader').remove(); };
  if (REDUCED || !window.gsap) {
    finishLoader();
    feedStatic();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* Défilement doux */
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4 });
  lenis.on('scroll', ScrollTrigger.update);
  window.__lenis = lenis;
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href')); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: 0, duration: 1.4 });
  }));

  /* Découpe en lettres */
  $$('[data-split]').forEach(el => {
    const txt = el.textContent; el.textContent = ''; el.setAttribute('aria-label', txt);
    [...txt].forEach(ch => { const s = document.createElement('span'); s.className = 'char'; s.setAttribute('aria-hidden', 'true'); s.textContent = ch === ' ' ? ' ' : ch; el.appendChild(s); });
  });

  /* Barre de progression + nav */
  gsap.to('.progress span', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
  ScrollTrigger.create({ start: 80, end: 'max', onToggle: s => $('.nav').classList.toggle('is-solid', s.isActive) });

  /* ---------- Préchargement puis entrée ---------- */
  const intro = gsap.timeline({ paused: true });
  intro
    .from('.hero__line .char', { yPercent: 110, rotate: 8, duration: 1.1, ease: 'expo.out', stagger: .025 })
    .from('.hero__portrait img', { yPercent: 40, scale: .9, opacity: 0, duration: 1.3, ease: 'expo.out' }, '-=.9')
    .from('.float', { scale: 0, opacity: 0, rotate: 0, duration: 1, ease: 'back.out(1.6)', stagger: .08 }, '-=1')
    .from('.hero__foot > *, .hero__scroll, .nav', { y: 24, opacity: 0, duration: .8, ease: 'power3.out', stagger: .08 }, '-=.7');

  const pile = $$('.loader__pile img');
  gsap.timeline()
    .from(pile, { yPercent: -160, rotate: i => [-14, 10, -4][i], opacity: 0, duration: .7, ease: 'expo.out', stagger: .22 })
    .from('.loader__name', { y: 20, opacity: 0, duration: .5 }, '-=.4')
    .to(pile, { x: i => [-1, 0, 1][i] * Math.min(innerWidth * .22, 240), rotate: i => [-10, 0, 10][i], duration: .7, ease: 'expo.inOut' }, '+=.15')
    .to('.loader', { yPercent: -100, duration: .9, ease: 'expo.inOut' }, '+=.1')
    .add(() => { finishLoader(); intro.play(); ScrollTrigger.refresh(); }, '-=.45')
    .timeScale(TOUCH ? 2.2 : 1.4);

  /* ---------- Héros : parallaxe souris + sortie au défilement ---------- */
  if (!TOUCH) {
    const depth = [.06, -.05, .04, -.07];
    const qs = $$('.float').map(f => ({ x: gsap.quickTo(f, 'x', { duration: .9, ease: 'power3' }), y: gsap.quickTo(f, 'y', { duration: .9, ease: 'power3' }) }));
    const px = gsap.quickTo('.hero__portrait img', 'x', { duration: 1.2, ease: 'power3' });
    $('.hero').addEventListener('mousemove', e => {
      const dx = e.clientX - innerWidth / 2, dy = e.clientY - innerHeight / 2;
      qs.forEach((q, i) => { q.x(dx * depth[i] * 2); q.y(dy * depth[i] * 2); });
      px(dx * -.015);
    });
  }
  const heroOut = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .6 } });
  heroOut
    .to('.hero__line:nth-child(1)', { xPercent: -18, ease: 'none' }, 0)
    .to('.hero__line:nth-child(2)', { xPercent: 18, ease: 'none' }, 0)
    .to('.hero__line:nth-child(3)', { scale: 1.25, ease: 'none' }, 0)
    .to('.hero__portrait img', { scale: 1.12, yPercent: 8, ease: 'none' }, 0)
    .to('.c1', { xPercent: -120, yPercent: -60, rotate: -30, ease: 'none' }, 0)
    .to('.c2', { xPercent: 120, yPercent: -80, rotate: 30, ease: 'none' }, 0)
    .to('.c3', { xPercent: -140, yPercent: 40, rotate: 20, ease: 'none' }, 0)
    .to('.c4', { xPercent: 140, yPercent: 60, rotate: -25, ease: 'none' }, 0)
    .to('.hero__foot, .hero__scroll', { opacity: 0, y: -40, ease: 'none' }, 0);

  /* ---------- Bandeau : vitesse liée au défilement ---------- */
  const mt = $('.marquee__track');
  const loop = gsap.to(mt, { xPercent: -50, duration: 22, ease: 'none', repeat: -1 });
  let calm = null;
  ScrollTrigger.create({
    trigger: '.marquee', start: 'top bottom', end: 'bottom top',
    onUpdate: s => {
      const v = s.getVelocity() / 300;
      gsap.to(loop, { timeScale: gsap.utils.clamp(-6, 6, 1 + Math.abs(v)) * (v < 0 ? -1 : 1), duration: .2, overwrite: true });
      if (calm) calm.kill();
      calm = gsap.delayedCall(.25, () => gsap.to(loop, { timeScale: 1, duration: 1.2, overwrite: true }));
    }
  });

  /* ---------- Le fil : défilement façon réseaux ---------- */
  const steps = FEED.length - 1;
  let last = -1;
  const setFeed = i => {
    if (i === last) return; last = i;
    $('#feed-i').textContent = String(i + 1).padStart(2, '0');
    $('#feed-tag').textContent = FEED[i].tag;
    gsap.fromTo('#feed-text', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .45, ease: 'power3.out', overwrite: true });
    $('#feed-text').textContent = FEED[i].text;
    $('#phone-cap').textContent = FEED[i].text;
    $$('#feed-dots i').forEach((d, k) => d.classList.toggle('on', k === i));
    const like = $('.act--like'); like.classList.remove('is-on');
    if (i % 2 === 0) {
      gsap.fromTo('#heart-burst', { scale: 0, opacity: 0, rotate: -15 }, { scale: 1, opacity: 1, rotate: 0, duration: .35, ease: 'back.out(2.5)', onComplete: () => { like.classList.add('is-on'); gsap.to('#heart-burst', { scale: 1.4, opacity: 0, duration: .4, delay: .15 }); } });
    }
  };
  setFeed(0);
  gsap.to(track, {
    yPercent: -100 * steps, ease: 'none',
    scrollTrigger: {
      trigger: '.feed', start: 'top top', end: () => `+=${innerHeight * steps * .75}`, pin: '.feed__pin', scrub: .5, anticipatePin: 1,
      snap: TOUCH ? { snapTo: (v, st) => { const d = st && st.direction ? st.direction : 1; return gsap.utils.clamp(0, 1, (d > 0 ? Math.ceil : Math.floor)(v * steps - 0.02 * d) / steps); }, inertia: false, duration: { min: .2, max: .4 }, delay: .15 } : { snapTo: 1 / steps, duration: { min: .2, max: .45 }, ease: 'power2.inOut', delay: .12 },
      onUpdate: s => setFeed(Math.round(s.progress * steps))
    }
  });
  gsap.from('.phone', { rotate: -8, y: 120, scale: .9, opacity: 0, ease: 'power3.out', scrollTrigger: { trigger: '.feed', start: 'top 85%', end: 'top 20%', scrub: .6 } });

  /* ---------- Titres : apparition mot par mot ---------- */
  $$('.reveal-words, .h2').forEach(h => {
    gsap.from(h, { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } });
  });
  $$('.kicker, .lead, .note, .small').forEach(el => gsap.from(el, { y: 20, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));

  /* ---------- Vidéos : entrée en éventail + inclinaison ---------- */
  gsap.from('.vcard', { y: 140, rotate: (i) => [-6, 0, 6][i % 3], opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.videos__row', start: 'top 85%' } });

  /* ---------- Galerie horizontale épinglée ---------- */
  const gpin = $('.gallery__pin');
  const dist = () => Math.max(0, gtrack.scrollWidth - innerWidth);
  const gTween = gsap.to(gtrack, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: {
      trigger: '.gallery', start: 'top top', end: () => `+=${dist()}`, pin: gpin, scrub: .6, invalidateOnRefresh: true, anticipatePin: 1,
      onUpdate: () => {
        const mid = innerWidth * .45; let active = 'marques';
        $$('.gcat', gtrack).forEach(c => { if (c.getBoundingClientRect().left < mid) active = c.dataset.cat; });
        $$('span', legend).forEach(s => s.classList.toggle('on', s.dataset.cat === active));
      }
    }
  });
  $$('.gitem', gtrack).forEach(it => {
    gsap.from(it, { y: 80, rotate: 4, opacity: 0, ease: 'power3.out', scrollTrigger: { trigger: it, containerAnimation: gTween, start: 'left 105%', end: 'left 70%', scrub: .5 } });
  });
  $$('span', legend)[0].classList.add('on');

  /* ---------- Services empilés ---------- */
  const cards = $$('.scard');
  cards.forEach((c, i) => {
    if (i === cards.length - 1) return;
    gsap.to(c, { scale: .9 - (cards.length - 2 - i) * .02, '--dim': .45, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true } });
  });
  cards.forEach(c => gsap.from($('img, video', c), { rotate: 14, y: 60, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top 30%', scrub: true } }));

  const sv = $('.scard__vid');
  if (sv) ScrollTrigger.create({ trigger: sv, start: 'top 90%', end: 'bottom 10%', onToggle: st => st.isActive ? sv.play().catch(() => {}) : sv.pause() });

  ScrollTrigger.create({ trigger: '.about-band', start: 'top 60px', end: 'bottom 60px', toggleClass: { targets: '.nav', className: 'is-light' } });

  /* ---------- Qui suis-je : ouverture du portrait ---------- */
  gsap.timeline({ scrollTrigger: { trigger: '.about', start: 'top 80%', end: 'center 55%', scrub: .6 } })
    .to('.about__media', { clipPath: 'inset(0% 0% 0% 0% round 32px)', ease: 'none' }, 0)
    .to('.about__media img', { scale: 1, ease: 'none' }, 0);
  $$('.reveal-lines').forEach(p => gsap.from(p, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 85%' } }));

  /* ---------- Méthode : la ligne se dessine ---------- */
  gsap.from('.chat .bubble', { y: 20, opacity: 0, scale: .96, duration: .6, stagger: .35, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.chat', start: 'top 75%' } });

  /* ---------- Contact : l'éventail d'affiches s'ouvre ---------- */
  gsap.fromTo('.cta__fan img', { rotate: 0, xPercent: 0, yPercent: 30, scale: .8, opacity: 0 },
    { rotate: i => [-14, 0, 14][i], xPercent: i => [-78, 0, 78][i], yPercent: i => [8, -4, 8][i], scale: 1, opacity: 1, ease: 'none',
      scrollTrigger: { trigger: '.cta', start: 'top 80%', end: 'center center', scrub: .6 } });

  /* ---------- Contact : lettres en vague ---------- */
  gsap.from('.cta__title .char', { yPercent: 115, duration: 1, ease: 'expo.out', stagger: .02, scrollTrigger: { trigger: '.cta', start: 'top 65%' } });
  gsap.from('.cta .btn', { scale: .6, opacity: 0, duration: 1, ease: 'back.out(1.8)', scrollTrigger: { trigger: '.cta', start: 'top 50%' } });

  /* ---------- Curseur, boutons aimantés, inclinaison 3D ---------- */
  if (!TOUCH) {
    const cur = $('.cursor');
    const cx = gsap.quickTo(cur, 'x', { duration: .25, ease: 'power3' }), cy = gsap.quickTo(cur, 'y', { duration: .25, ease: 'power3' });
    addEventListener('mousemove', e => { cx(e.clientX); cy(e.clientY); });
    document.addEventListener('mouseover', e => {
      const t = e.target;
      cur.classList.toggle('is-big', !!t.closest('.gitem, .vcard video'));
      $('.cursor__label').textContent = t.closest('.vcard video') ? 'Son' : 'Voir';
      cur.classList.toggle('is-link', !t.closest('.gitem, .vcard video') && !!t.closest('a, button'));
    });
    $$('.magnetic').forEach(b => {
      const mx = gsap.quickTo(b, 'x', { duration: .5, ease: 'elastic.out(1,.4)' }), my = gsap.quickTo(b, 'y', { duration: .5, ease: 'elastic.out(1,.4)' });
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .35); my((e.clientY - r.top - r.height / 2) * .35); });
      b.addEventListener('mouseleave', () => { mx(0); my(0); });
    });
    $$('.gitem, .vcard__frame').forEach(el => {
      const rx = gsap.quickTo(el, 'rotationX', { duration: .6, ease: 'power3' }), ry = gsap.quickTo(el, 'rotationY', { duration: .6, ease: 'power3' });
      gsap.set(el, { transformPerspective: 900 });
      el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 14); rx(((e.clientY - r.top) / r.height - .5) * -14); });
      el.addEventListener('mouseleave', () => { rx(0); ry(0); });
    });
  }

  addEventListener('load', () => ScrollTrigger.refresh());
  $$('.faq__item').forEach(d => d.addEventListener('toggle', () => ScrollTrigger.refresh()));

  function feedStatic() {
    // Sans animation : le fil devient une simple liste défilante dans le téléphone
    const scr = $('.phone__screen'); scr.style.overflowY = 'auto'; scr.style.scrollSnapType = 'y mandatory';
    $$('.phone__slide').forEach(s => { s.style.position = 'relative'; s.style.top = '0'; s.style.scrollSnapAlign = 'start'; });
    $('.phone__track').style.position = 'relative';
    $('#feed-text').textContent = FEED[0].text;
  }
})();
