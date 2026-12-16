// Professional portfolio: dependency-free interactions
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const EMAIL = document.body.dataset.email || 'nurulsyhrahhh@gmail.com';
  const SITE = 'https://syhrahhh11.github.io/portfolio_nurulsyahirah/';
  const EPORT = 'https://syhrahhh11.github.io/eportfolio_nurulsyahirah/';
  const CV = 'assets/docs/CV_Nurul_Syahirah.pdf';
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
  };
  $$('.js-email').forEach(el => { el.textContent = EMAIL; });

  // ---------- toast ----------
  const toastEl = $('#toast');
  let toastT;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // ---------- mobile menu ----------
  const menuBtn = $('#menuBtn');
  const menu = $('#mobileMenu');
  const closeMenu = () => { if (menu) { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); } };
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
    });
    menu.addEventListener('click', e => { if (e.target.closest('a, button')) closeMenu(); });
  }

  // ---------- nav state, active link, progress bar, floating buttons ----------
  const nav = $('#nav');
  const hero = $('.hero');
  const links = $$('.nav__links a');
  const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const bar = $('#progress');
  const toTop = $('#toTop');
  const dockQuick = $('.dock__quick');
  function onScroll() {
    const pastHero = hero ? hero.getBoundingClientRect().bottom < 80 : true;
    if (nav) nav.classList.toggle('solid', pastHero);
    let current = null;
    sections.forEach(s => { if (s.getBoundingClientRect().top < 140) current = s.id; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
    const h = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`;
    if (toTop) toTop.classList.toggle('show', scrollY > 900);
    if (dockQuick) dockQuick.classList.toggle('show', pastHero);
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
  if (toTop) toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  // ---------- reveal on scroll (also fills the skill bars) ----------
  const els = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(el => el.classList.add('in'));
  }

  // ---------- count up the key numbers once ----------
  const nums = $$('[data-to]');
  const runCount = el => {
    const to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0);
    if (reduce) { el.textContent = to.toFixed(dec); return; }
    let t0 = null;
    const step = ts => {
      t0 = t0 || ts;
      const f = Math.min(1, (ts - t0) / 1200);
      el.textContent = (to * (1 - Math.pow(1 - f, 3))).toFixed(dec);
      if (f < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const stats = $('#stats');
  if (stats && 'IntersectionObserver' in window) {
    const io2 = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { nums.forEach(runCount); io2.disconnect(); } }, { threshold: 0.4 });
    io2.observe(stats);
  }

  // ---------- availability countdown (internship starts 1 Oct 2027) ----------
  (function () {
    const start = new Date(2027, 9, 1), now = new Date();
    let txt;
    if (now >= start) txt = 'Available now';
    else {
      const months = (start.getFullYear() - now.getFullYear()) * 12 + start.getMonth() - now.getMonth() - (now.getDate() > 1 ? 1 : 0);
      const days = Math.ceil((start - now) / 86400000);
      txt = months >= 1 ? `Starts in ${months} month${months > 1 ? 's' : ''}` : `Starts in ${days} day${days > 1 ? 's' : ''}`;
    }
    const a = $('#countdown'), b = $('#countdown2');
    if (a) a.textContent = txt;
    if (b) b.textContent = txt.replace('Starts in ', '') + (now >= start ? '' : ' (1 Oct 2027)');
  })();

  // ---------- rotating role words in the hero ----------
  const rot = $('.rotator');
  if (rot && !reduce) {
    const words = (rot.dataset.words || '').split('|').filter(Boolean);
    let w = 0;
    if (words.length > 1) setInterval(() => {
      rot.classList.add('out');
      setTimeout(() => { w = (w + 1) % words.length; rot.textContent = words[w]; rot.classList.remove('out'); }, 350);
    }, 2600);
  }

  // ---------- spotlight that follows the pointer ----------
  if (!reduce && matchMedia('(hover: hover)').matches) {
    $$('.spot').forEach(el => el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }));
  }

  // ---------- filter buttons (projects, experience, awards) ----------
  $$('.filters[data-filter]').forEach(group => {
    const list = document.getElementById(group.dataset.filter);
    if (!list) return;
    const items = $$('[data-type]', list);
    const countEl = group.dataset.count ? document.getElementById(group.dataset.count) : null;
    const apply = f => {
      let shown = 0;
      items.forEach(item => {
        const hide = f !== 'all' && !item.dataset.type.split(/\s+/).includes(f);
        item.classList.toggle('is-hidden', hide);
        if (!hide) shown++;
      });
      if (countEl) countEl.textContent = `Showing ${shown} of ${items.length} projects`;
    };
    group.addEventListener('click', e => {
      const b = e.target.closest('button[data-f]');
      if (!b) return;
      group.querySelectorAll('button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      apply(b.dataset.f);
    });
    apply('all');
  });

  // ---------- generic modal helper (focus trap, Escape, restore focus) ----------
  const modals = [];
  function makeModal(el, onClose) {
    let opener = null;
    const m = {
      el,
      open(from) {
        opener = from || document.activeElement;
        el.hidden = false;
        document.documentElement.style.overflow = 'hidden';
        if (!modals.includes(m)) modals.push(m);
      },
      close() {
        if (el.hidden) return;
        el.hidden = true;
        modals.splice(modals.indexOf(m), 1);
        if (!modals.length) document.documentElement.style.overflow = '';
        if (onClose) onClose();
        if (el.contains(document.activeElement)) document.activeElement.blur();
        if (opener && opener.focus && document.contains(opener)) opener.focus({ preventScroll: true });
      },
      trap(e) {
        const f = $$('button, a[href], input, textarea, video[controls], [tabindex="0"]', el).filter(x => x.offsetParent && !x.disabled);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    el.addEventListener('click', e => { if (e.target === el || e.target.closest('[data-close]')) m.close(); });
    return m;
  }
  const top = () => modals[modals.length - 1];

  // ---------- viewer: project details, photos and skill evidence ----------
  const viewer = $('#viewer');
  let openViewer = () => {};
  let photo = () => {};
  if (viewer) {
    const panel = $('.viewer__panel', viewer);
    const stage = $('#vstage');
    const count = $('#vcount');
    const body = $('#vbody');
    const arrows = $$('[data-photo]', viewer);
    let imgs = [], k = 0, title = '';
    const vm = makeModal(viewer, () => { stage.innerHTML = ''; });
    vm.keys = e => {
      if (e.key === 'ArrowRight') photo(k + 1);
      else if (e.key === 'ArrowLeft') photo(k - 1);
    };
    const isVid = s => /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(s);
    photo = n => {
      if (!imgs.length) return;
      k = (n + imgs.length) % imgs.length;
      const src = imgs[k];
      stage.innerHTML = isVid(src)
        ? `<video src="${esc(src)}" controls playsinline preload="metadata" aria-label="${esc(title)}, video"></video>`
        : `<img src="${esc(src)}" alt="${esc(title)}, photo ${k + 1} of ${imgs.length}">`;
      count.textContent = imgs.length > 1 ? `${k + 1} / ${imgs.length}` : '';
      arrows.forEach(a => { a.hidden = imgs.length < 2; });
    };
    openViewer = (images, html, label, from) => {
      imgs = images; title = label;
      panel.classList.toggle('no-media', !imgs.length);
      body.innerHTML = html;
      photo(0);
      vm.open(from);
      $('.viewer__x', viewer).focus();
    };
    viewer.addEventListener('click', e => { const a = e.target.closest('[data-photo]'); if (a) photo(k + +a.dataset.photo); });
    let sx = null;
    stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) photo(k + (dx < 0 ? 1 : -1)); sx = null; });
  }
  const list = s => (s || '').split(',').map(x => x.trim()).filter(Boolean);

  // projects: the popup shows the hidden .detail block plus any screenshots
  $$('.feature, .project').forEach(card => {
    const detail = $('.detail', card);
    if (!detail) return;
    const go = e => openViewer(list(card.dataset.img), detail.innerHTML, $('h3', card).textContent, e.currentTarget);
    $$('[data-open]', card).forEach(b => b.addEventListener('click', go));
  });

  // highlight photos
  $$('.shot').forEach(s => {
    const im = list(s.dataset.img);
    if (im.length > 1) s.dataset.count = im.length + ' photos';
    s.addEventListener('click', () => openViewer(im, `<h3>${esc(s.dataset.title || '')}</h3><p class="muted">${esc(s.dataset.sub || '')}</p>`, s.dataset.title || '', s));
  });

  // ---------- skills: click a skill to see where it was used ----------
  const LVL = { 4: 'Strong', 3: 'Proficient', 2: 'Working knowledge', 1: 'Learning' };
  const SCORE = { 4: 100, 3: 85, 2: 65, 1: 40 };
  const skills = $$('.skillset li[data-key]').map(li => ({
    li,
    key: li.dataset.key,
    name: li.textContent.trim(),
    lvl: +li.dataset.lvl || 1,
    group: $('h3', li.closest('.skillset')).textContent.trim(),
    ev: (li.dataset.ev || '').split('|').map(x => x.trim()).filter(Boolean)
  }));
  const byKey = Object.fromEntries(skills.map(s => [s.key, s]));
  function showSkill(s, from) {
    const html = `<p class="detail__kicker">${esc(s.group)}</p><h3>${esc(s.name)}</h3><span class="lvl">${LVL[s.lvl]}</span>
      <h4>Where I have used it</h4><ul class="ev-list">${s.ev.map(x => `<li><svg aria-hidden="true"><use href="#i-check"/></svg><span>${esc(x)}</span></li>`).join('')}</ul>`;
    openViewer([], html, s.name, from);
  }
  skills.forEach(s => {
    s.li.tabIndex = 0;
    s.li.setAttribute('role', 'button');
    s.li.setAttribute('aria-label', `${s.name}, ${LVL[s.lvl]}. Show where I used it`);
    s.li.addEventListener('click', () => showSkill(s, s.li));
    s.li.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showSkill(s, s.li); } });
  });

  // ---------- role fit checker ----------
  const chipsBox = $('#fitChips');
  const picked = new Set();
  if (chipsBox && skills.length) {
    const groups = {};
    skills.forEach(s => { (groups[s.group] = groups[s.group] || []).push(s); });
    chipsBox.innerHTML = Object.entries(groups).map(([g, arr]) =>
      `<div class="fit__group"><b>${esc(g)}</b><div>${arr.map(s => `<button type="button" class="chip" data-key="${esc(s.key)}" aria-pressed="false"><svg aria-hidden="true"><use href="#i-check"/></svg>${esc(s.name)}</button>`).join('')}</div></div>`
    ).join('');
    const ring = $('#fitRing'), pct = $('#fitPct'), verdict = $('#fitVerdict'), out = $('#fitList');
    const mailBtn = $('[data-action="fitmail"]');
    const roleBtns = $$('.fit__roles button');
    const render = () => {
      $$('.chip', chipsBox).forEach(c => c.setAttribute('aria-pressed', picked.has(c.dataset.key)));
      const sel = [...picked].map(k => byKey[k]).filter(Boolean);
      const score = sel.length ? Math.round(sel.reduce((a, s) => a + SCORE[s.lvl], 0) / sel.length) : 0;
      ring.style.setProperty('--p', score);
      pct.textContent = score + '%';
      verdict.textContent = !sel.length ? 'Choose a role or some skills to start.'
        : score >= 85 ? 'Strong fit: I can contribute from week one.'
        : score >= 70 ? 'Good fit: solid base, quick to ramp up.'
        : 'Growing fit: I am actively learning these.';
      out.innerHTML = sel.sort((a, b) => b.lvl - a.lvl).map(s =>
        `<li data-lvl="${s.lvl}"><b>${esc(s.name)}<em>${LVL[s.lvl]}</em></b><span>${esc(s.ev[0] || '')}</span></li>`).join('');
      mailBtn.disabled = !sel.length;
    };
    chipsBox.addEventListener('click', e => {
      const c = e.target.closest('.chip'); if (!c) return;
      picked.has(c.dataset.key) ? picked.delete(c.dataset.key) : picked.add(c.dataset.key);
      roleBtns.forEach(b => b.classList.remove('on'));
      render();
    });
    roleBtns.forEach(b => b.addEventListener('click', () => {
      picked.clear();
      b.dataset.role.split(',').forEach(k => { if (byKey[k.trim()]) picked.add(k.trim()); });
      roleBtns.forEach(x => x.classList.toggle('on', x === b));
      render();
    }));
    $('[data-action="fitclear"]').addEventListener('click', () => { picked.clear(); roleBtns.forEach(b => b.classList.remove('on')); render(); });
    mailBtn.addEventListener('click', () => {
      const role = (roleBtns.find(b => b.classList.contains('on')) || {}).textContent || 'Internship opportunity';
      const names = [...picked].map(k => byKey[k].name).join(', ');
      mailto(`${role}: internship opportunity`, `Hi Syahirah,\n\nWe have a ${role} position that needs: ${names}.\n\nWould you be available for a short call?\n\nBest regards,\n`);
    });
    render();
  }

  // ---------- actions ----------
  function mailto(subject, body) {
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  async function copyText(t, msg) {
    try { await navigator.clipboard.writeText(t); toast(msg); }
    catch (e) {
      const ta = document.createElement('textarea');
      ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast(msg); } catch (e2) { toast(t); }
      ta.remove();
    }
  }
  function vcard() {
    const v = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Elias;Nurul Syahirah;;;', 'FN:Nurul Syahirah Elias',
      'TITLE:Software Engineer Intern candidate', 'ORG:Universiti Sultan Zainal Abidin (UniSZA)',
      `EMAIL;TYPE=INTERNET:${EMAIL}`, `URL:${SITE}`, 'URL:https://www.linkedin.com/in/nurulsyahirahelias/',
      'ADR;TYPE=HOME:;;;Batu Pahat;Johor;;Malaysia', 'NOTE:Available for internship Oct 2027 - Feb 2028', 'END:VCARD'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([v], { type: 'text/vcard' }));
    a.download = 'Nurul_Syahirah_Elias.vcf';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Contact card downloaded');
  }
  async function share() {
    const data = { title: 'Nurul Syahirah Elias | Software Engineer', text: 'Software Engineer intern candidate, available Oct 2027', url: location.protocol.startsWith('http') ? location.href.split('#')[0] : SITE };
    if (navigator.share) { try { await navigator.share(data); return; } catch (e) { if (e.name === 'AbortError') return; } }
    copyText(data.url, 'Link copied to clipboard');
  }
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    store.set('ns-theme', t);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = t === 'dark' ? '#0e0a22' : '#120d2b';
  }
  const toggleTheme = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    toast(next === 'dark' ? 'Dark mode on' : 'Light mode on');
  };

  // recruiter quick view
  const quickEl = $('#quick');
  const quick = quickEl ? makeModal(quickEl) : null;
  const openQuick = from => { if (!quick) return; closePalette(); quick.open(from); $('.viewer__x', quickEl).focus(); };

  // command palette
  const palEl = $('#palette');
  const pal = palEl ? makeModal(palEl) : null;
  const palInput = $('#paletteInput');
  const palList = $('#paletteList');
  let palItems = [], palSel = 0, palShown = [];
  function buildPalette() {
    const go = id => () => { const t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
    palItems = [
      { i: '⚡', t: 'Recruiter quick view', s: 'R', run: () => openQuick() },
      { i: '📄', t: 'Download CV (PDF)', s: 'Action', run: () => openCV() },
      { i: '🖨️', t: 'Print or save a one-page résumé', s: 'P', run: () => window.print() },
      { i: '✉️', t: 'Copy email address', s: 'Action', run: () => copyText(EMAIL, 'Email copied: ' + EMAIL) },
      { i: '📇', t: 'Save contact card (vCard)', s: 'Action', run: vcard },
      { i: '🔗', t: 'Share this portfolio', s: 'Action', run: share },
      { i: '🌓', t: 'Switch light / dark mode', s: 'T', run: toggleTheme },
      { i: '📚', t: 'Open my academic e-portfolio', s: 'Link', run: () => window.open(EPORT, '_blank', 'noopener') },
      { i: '💼', t: 'Open LinkedIn', s: 'Link', run: () => window.open('https://www.linkedin.com/in/nurulsyahirahelias/', '_blank', 'noopener') },
      { i: '🐙', t: 'Open GitHub', s: 'Link', run: () => window.open('https://github.com/syhrahhh11', '_blank', 'noopener') }
    ];
    $$('main section[id]').forEach(sec => {
      const h = $('h2', sec);
      if (h) palItems.push({ i: '§', t: h.textContent.trim(), s: 'Section', run: go(sec.id) });
    });
    $$('.feature, .project').forEach(card => {
      const b = $('[data-open]', card);
      palItems.push({ i: '🧩', t: $('h3', card).textContent.trim(), s: 'Project', k: (card.dataset.type || '') + ' ' + $$('.tags li', card).map(x => x.textContent).join(' '), run: () => b && b.click() });
    });
    skills.forEach(s => palItems.push({ i: '🛠️', t: s.name, s: 'Skill · ' + LVL[s.lvl], k: s.ev.join(' '), run: () => showSkill(s) }));
    $$('#awardgrid .award').forEach(a => {
      const b = $('b', a);
      palItems.push({ i: $('.award__ico', a).textContent, t: b.textContent.trim(), s: 'Award', run: () => { go('awards')(); } });
    });
    $$('#journey .j h3').forEach(h => palItems.push({ i: '🗂️', t: h.textContent.trim(), s: 'Experience', k: h.parentElement.textContent, run: () => { go('experience')(); } }));
  }
  function renderPalette() {
    const q = palInput.value.trim().toLowerCase();
    const words = q.split(/\s+/).filter(Boolean);
    palShown = palItems.filter(it => {
      const hay = (it.t + ' ' + it.s + ' ' + (it.k || '')).toLowerCase();
      return words.every(w => hay.includes(w));
    }).slice(0, 40);
    palSel = Math.min(palSel, Math.max(0, palShown.length - 1));
    palList.innerHTML = palShown.length
      ? palShown.map((it, n) => `<li role="option" id="pi-${n}" data-n="${n}" aria-selected="${n === palSel}"><span class="pi" aria-hidden="true">${esc(it.i)}</span><span>${esc(it.t)}</span><small>${esc(it.s)}</small></li>`).join('')
      : '<li class="empty">No results. Try "PHP", "award" or "contact".</li>';
    palInput.setAttribute('aria-activedescendant', palShown.length ? 'pi-' + palSel : '');
    const cur = $(`[data-n="${palSel}"]`, palList);
    if (cur) cur.scrollIntoView({ block: 'nearest' });
  }
  function openPalette(from) {
    if (!pal) return;
    if (!palItems.length) buildPalette();
    closeMenu();
    palInput.value = ''; palSel = 0; renderPalette();
    pal.open(from);
    palInput.focus();
  }
  function closePalette() { if (pal && !palEl.hidden) pal.close(); }
  function runPalette(n) {
    const it = palShown[n]; if (!it) return;
    pal.close();
    setTimeout(it.run, 30);
  }
  if (pal) {
    palInput.addEventListener('input', () => { palSel = 0; renderPalette(); });
    palInput.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); palSel = Math.min(palShown.length - 1, palSel + 1); renderPalette(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); palSel = Math.max(0, palSel - 1); renderPalette(); }
      else if (e.key === 'Enter') { e.preventDefault(); runPalette(palSel); }
    });
    palList.addEventListener('click', e => { const li = e.target.closest('li[data-n]'); if (li) runPalette(+li.dataset.n); });
    palList.addEventListener('mousemove', e => {
      const li = e.target.closest('li[data-n]');
      if (li && +li.dataset.n !== palSel) { palSel = +li.dataset.n; $$('li[data-n]', palList).forEach(x => x.setAttribute('aria-selected', +x.dataset.n === palSel)); }
    });
  }

  // CV: if the PDF has not been uploaded yet, offer the printable résumé instead of a 404 page
  let cvMissing = false;
  if (location.protocol.startsWith('http')) {
    fetch(CV, { method: 'HEAD' }).then(r => { cvMissing = !r.ok; }).catch(() => {});
  }
  function openCV() {
    if (cvMissing) { toast('The PDF CV is being updated. Opening the printable résumé instead.'); setTimeout(() => window.print(), 900); }
    else window.open(CV, '_blank', 'noopener');
  }
  document.addEventListener('click', e => {
    const a = e.target.closest(`a[href="${CV}"]`);
    if (a && cvMissing) { e.preventDefault(); openCV(); }
  });

  // buttons with data-action
  const actions = {
    quick: openQuick,
    palette: openPalette,
    theme: toggleTheme,
    copyemail: () => copyText(EMAIL, 'Email copied: ' + EMAIL),
    vcard,
    print: () => window.print(),
    share
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-action]');
    if (b && actions[b.dataset.action]) actions[b.dataset.action](b);
  });

  // email composer
  const compose = $('#compose');
  if (compose) compose.addEventListener('submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(compose));
    const name = compose.elements.name;
    if (!f.name.trim()) { name.setAttribute('aria-invalid', 'true'); name.focus(); toast('Please add your name'); return; }
    name.removeAttribute('aria-invalid');
    const role = f.role.trim() || 'Internship opportunity';
    const subject = `${role}${f.company.trim() ? ' at ' + f.company.trim() : ''}`;
    const body = `${f.msg.trim() || 'Hi Syahirah,'}\n\n${f.name.trim()}${f.company.trim() ? '\n' + f.company.trim() : ''}`;
    mailto(subject, body);
    toast('Opening your email app…');
  });

  // ---------- keyboard ----------
  addEventListener('keydown', e => {
    const m = top();
    if (m) {
      if (e.key === 'Escape') { e.preventDefault(); m.close(); }
      else if (e.key === 'Tab') m.trap(e);
      else if (m.keys) m.keys(e);
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); return; }
    const typing = e.target.closest && e.target.closest('input, textarea, select, [contenteditable="true"]');
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '/') { e.preventDefault(); openPalette(); }
    else if (e.key === 'r' || e.key === 'R') openQuick();
    else if (e.key === 't' || e.key === 'T') toggleTheme();
    else if (e.key === 'p' || e.key === 'P') window.print();
  });

  const yr = $('#year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
