(() => {
  const W = window.WORLDS, P = window.PARTS, D = window.PITCH, B = window.BRAND, root = document.documentElement, $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = (ms) => new Promise((r) => setTimeout(r, ms));
  $('#bn').textContent = B.name; $('#bl').textContent = B.line;
  /* media: one element per world. A flight rests on its last frame once landed. */
  const bg = $('.bg');
  const pic = (n) => { const i = new Image(); i.src = 'img/' + n + '.jpg'; return i; };
  W.forEach((w) => {
    if (w.image) { w.el = pic(w.image); w.still = w.el; w.el.alt = ''; }
    else { const v = document.createElement('video'); Object.assign(v, { muted: true, playsInline: true, preload: 'none', loop: !w.flight, src: 'media/' + (w.flight || w.video) + '.mp4' }); w.el = v; w.still = pic(w.flight ? w.flight + '-0' : w.poster); if (w.flight) v.poster = 'img/' + w.flight + '-1.jpg'; else v.poster = 'img/' + w.poster + '.jpg'; }
    if (w.peek) { const p = document.createElement('video'); Object.assign(p, { muted: true, loop: true, playsInline: true, preload: 'none', src: 'media/' + w.peek + '.mp4' }); w.pk = { el: p, still: pic('p-' + w.peek), nav: w.peekName }; } bg.append(w.el); w.node = document.getElementById(w.id); $('h1', w.node).textContent = w.title; $('h1', w.node).classList.toggle('long', w.title.length > 6); $('.content dl', w.node).innerHTML = w.facts.map((f) => '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>').join('');
  });
  ['#nav', '#sheet'].forEach((q) => $(q).innerHTML = P.map((p) => '<a href="#' + p[0] + '">' + p[1] + '</a>').join('')); $('#list').innerHTML = W.map((w, i) => '<button type="button" data-w="' + i + '">' + w.nav + '</button>').join('');
  const worldOf = (id) => { const n = document.getElementById(id); return n ? W.findIndex((w) => w.node.contains(n)) : -1; }, ahead = () => W[at].pk || W[next];
  /* state */
  let at = 0, next = 1, busy = false, exp = 0, mask = 0, flying = null, tx = 0, ty = 0, rx = 0, ry = 0, last = 0, vw = 0, vh = 0, px = 0, py = 0, qx = 0, qy = 0, skip = null;
  const cv = $('#lens'), g = cv.getContext('2d'), cur = $('.cursor'), dim = $('.dim');
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); vw = innerWidth; vh = innerHeight; cv.width = vw * d; cv.height = vh * d; g.setTransform(d, 0, 0, d, 0, 0); };
  const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const anim = (set, ms) => new Promise((ok) => { if (reduce) { set(1); return ok(); } const t0 = performance.now(); let done = false; const end = () => { if (!done) { done = true; set(1); ok(); } }; (function f() { if (done) return; const k = Math.min(1, (performance.now() - t0) / ms); set(ease(k)); k < 1 ? requestAnimationFrame(f) : end(); })(); setTimeout(end, ms + 500); });
  let run = 0, lockT = 0, part = '';
  function prepare(w) { if (w.el.tagName === 'VIDEO' && w.el.preload !== 'auto') { w.el.preload = 'auto'; w.el.load(); } }
  function show(i, landed) {
    at = i; next = Math.min(i + 1, W.length - 1); run = 0; const w = W[i]; root.classList.add('cut');
    W.forEach((x, k) => { x.el.classList.toggle('on', k === i); x.node.classList.toggle('on', k === i); if (x.el.pause && k !== i) x.el.pause(); });
    const name = w.pk ? w.pk.nav : W[next].nav; $$('.next-name', w.node).forEach((n) => n.textContent = name); $('.cap-l', w.node).textContent = w.pk ? 'Enter' : 'Next'; $$('.portal', w.node).forEach((p) => p.setAttribute('aria-label', (w.pk ? 'Enter ' : 'Fly to ') + name));
    $$('button', $('#list')).forEach((a, k) => k === i ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'));
    prepare(w); if (w.flight) { if (!landed) { const v = w.el, end = () => { v.currentTime = Math.max(0, v.duration - .06); }; v.pause(); v.readyState ? end() : v.addEventListener('loadedmetadata', end, { once: true }); } } else if (w.el.play && !reduce) w.el.play().catch(() => {});
    const n = ahead(); prepare(n); if (n !== w) { if (n.flight) { n.el.pause(); if (n.el.readyState) n.el.currentTime = 0; } else if (n.el.play && !reduce) n.el.play().catch(() => {}); }
    scrollTo({ top: 0, behavior: 'instant' }); lockT = performance.now() + 900; onScroll(); reveal(); setTimeout(() => root.classList.remove('cut'), 60);
  }
  function reveal() { const n = W[at].node; n.classList.remove('reveal'); void n.offsetWidth; n.classList.add('reveal'); }
  const fullLand = (v) => new Promise((ok) => { let done = false; const end = () => { if (!done) { done = true; skip = null; ok(); } }; v.addEventListener('ended', end, { once: true }); skip = () => { v.pause(); v.currentTime = Math.max(0, v.duration - .06); end(); }; setTimeout(end, 9000); });
  // quick = a menu jump: the window opens on the place itself, without the long flight
  async function travel(to, quick, then) {
    if (busy || to < 0) return; if (to === at) return then && then(); busy = true; tx = ty = 0; const w = W[to], base = lensE(); closeMenu();
    if (reduce) { show(to); mask = 1; busy = false; then ? then() : focusTitle(); return; }
    try {
      flying = w; flyStill = !!(quick && w.flight); next = to; prepare(w); root.classList.add('travel'); exp = base;
      const open = (ms) => anim((k) => exp = base + (1 - base) * k, ms);
      if (w.flight && !quick) { const v = w.el; if (v.readyState < 3) await Promise.race([new Promise((r) => v.addEventListener('canplay', r, { once: true })), wait(2500)]); v.currentTime = 0; v.playbackRate = 1.4; const landed = fullLand(v); v.play().catch(() => skip && skip()); $('.skipf').hidden = false; await open(1100); await landed; }
      else { if (!w.flight && w.el.play) w.el.play().catch(() => {}); await open(quick ? 650 : 1100); }
      root.classList.add('arrive'); show(to, !quick); if (then) then(); await wait(90); exp = 0; mask = 0; flying = null; root.classList.remove('travel'); requestAnimationFrame(() => root.classList.remove('arrive')); if (!then) focusTitle(); await anim((k) => mask = k, 1050);
    } finally { $('.skipf').hidden = true; skip = null; flying = null; flyStill = false; exp = 0; mask = 1; root.classList.remove('travel', 'arrive'); busy = false; }
  }
  let flyStill = false; const ends = {}; W.forEach((w) => { if (w.flight) ends[w.id] = pic(w.flight + '-1'); });
  const lensE = () => { const p = $('.portal.wide', W[at].node); return p && run > 0 ? run * .82 : 0; };
  const toPart = (id) => { const n = document.getElementById(id); scrollTo({ top: n.getBoundingClientRect().top + scrollY - 64, behavior: 'instant' }); lockT = performance.now() + 500; };
  function focusTitle() { const h = $('h1', W[at].node); h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); }
  /* the window */
  function shape(w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); const o = [], P = Math.PI; [[w / 2 - r, -h / 2 + r, -P / 2], [w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, P / 2], [-w / 2 + r, -h / 2 + r, P]].forEach(([x, y, a]) => { for (let i = 0; i <= 10; i++) { const t = a + P / 2 * i / 10; o.push([x + Math.cos(t) * r, y + Math.sin(t) * r]); } }); return o; }
  const cover = (m) => { const mw = m.videoWidth || m.naturalWidth, mh = m.videoHeight || m.naturalHeight; if (!mw) return; const q = Math.max(vw / mw, vh / mh); g.drawImage(m, (vw - mw * q) / 2, (vh - mh * q) / 2, mw * q, mh * q); };
  let anchor = null;
  function frame(t) {
    requestAnimationFrame(frame); if (document.hidden) return; const dt = Math.min(40, t - last || 16); last = t; const k = Math.min(1, dt * .009); rx += (tx - rx) * k; ry += (ty - ry) * k; qx += (px - qx) * .2; qy += (py - qy) * .2; cur.style.transform = 'translate3d(' + qx + 'px,' + qy + 'px,0)';
    g.clearRect(0, 0, vw, vh); const rects = $$('.portal', W[at].node).map((p) => p.getBoundingClientRect()); if (!flying || !anchor) anchor = rects.find((b) => b.bottom > 0 && b.top < vh) || null; if (flying && !anchor) anchor = { left: vw / 2 - 1, top: vh / 2 - 1, width: 2, height: 2 };
    const b = anchor; if (!b) return; const wide = b.width > b.height * 1.4, e = flying ? exp : (wide ? lensE() : 0), s = e ? 1 : (wide ? 1 : mask), bx = b.left + b.width / 2, by = b.top + b.height / 2;
    const w = (b.width + (vw - b.width) * e) * s, h = (b.height + (vh - b.height) * e) * s; if (w < 1 || h < 1) return; const f = wide ? .25 : 1, ax = rx * f * (1 - e) * Math.PI / 180, ay = ry * f * (1 - e) * Math.PI / 180, X0 = bx + (vw / 2 - bx) * e, Y0 = by + (vh / 2 - by) * e;
    g.save(); g.beginPath(); shape(w, h, 90 * (1 - e) * s).forEach(([x, y], i) => { const z = x * Math.sin(ay) - y * Math.sin(ax), p = 850 / (850 + z), X = X0 + x * Math.cos(ay) * p, Y = Y0 + y * Math.cos(ax) * p; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.save(); g.clip(); g.fillStyle = '#030303'; g.fillRect(0, 0, vw, vh);
    const n = flying || ahead(), v = n.el, live = v.tagName === 'VIDEO' && v.readyState > 1; if (!live || (n.flight && !flying)) { if (n.still.naturalWidth) cover(n.still); } else cover(v); if (flyStill && ends[n.id] && ends[n.id].naturalWidth) cover(ends[n.id]); else if (live && flying === n) cover(v);
    g.restore(); if (e < .98) { g.strokeStyle = 'rgba(255,255,255,' + (.55 * (1 - e)) + ')'; g.lineWidth = 1.25; g.stroke(); } g.restore();
  }
  /* scroll depth */
  function onScroll() {
    const d = Math.min(1, scrollY / (innerHeight * .75)); root.style.setProperty('--d', d.toFixed(3)); root.classList.toggle('deepened', d > .3);
    const m = $('.eco-map'), r = m.getBoundingClientRect(); if (r.height && !reduce) m.style.setProperty('--p', Math.max(0, Math.min(1, (innerHeight * .72 - r.top) / r.height)).toFixed(3));
    const o = $('.onward', W[at].node); if (o && !reduce) { const b = o.getBoundingClientRect(); run = Math.max(0, Math.min(1, -b.top / Math.max(1, b.height - innerHeight))); o.style.setProperty('--run', run.toFixed(3)); if (run > .985 && !busy && performance.now() > lockT) travel(next); } else run = 0;
    let cur = ''; $$('.part', W[at].node).forEach((p) => { if (p.getBoundingClientRect().top < innerHeight * .45) cur = p.id; }); if (cur && W[at].pk && scrollY + innerHeight > root.scrollHeight - 4) cur = 'contact'; if (cur !== part) { part = cur; ['#nav', '#sheet'].forEach((q) => $$('a', $(q)).forEach((a) => a.getAttribute('href') === '#' + cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); }
  }
  const hold = (e) => { if (busy || performance.now() < lockT) e.preventDefault(); }; addEventListener('wheel', hold, { passive: false }); addEventListener('touchmove', hold, { passive: false });
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', () => { size(); onScroll(); });
  /* input */
  const menu = $('.menu'), sheet = $('#sheet'); function closeMenu() { sheet.hidden = true; menu.setAttribute('aria-expanded', 'false'); menu.textContent = 'Menu'; } menu.addEventListener('click', () => { const o = sheet.hidden; sheet.hidden = !o; menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; });
  const jump = (id) => { const i = worldOf(id); if (i === at) { closeMenu(); const n = document.getElementById(id); scrollTo({ top: n.getBoundingClientRect().top + scrollY - 64, behavior: reduce ? 'auto' : 'smooth' }); } else travel(i, true, () => toPart(id)); };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); const id = a.getAttribute('href').slice(1); if (id === 'top') { if (at) travel(0, true); else scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); } else { jump(id); if (!a.closest('.down')) history.replaceState(null, '', '#' + id); } }
    const l = e.target.closest('#list button'); if (l) travel(+l.dataset.w, true); if (e.target.closest('.portal')) W[at].pk ? jump('stage') : travel(next);
  });
  $('.skipf').addEventListener('click', () => skip && skip()); addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (skip) skip(); else closeMenu(); } }); addEventListener('popstate', () => { const id = location.hash.slice(1); if (worldOf(id) >= 0) jump(id); });
  addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; if (e.pointerType !== 'mouse') return; cur.classList.add('on'); root.classList.add('seen'); cur.classList.toggle('enter', !!e.target.closest('.portal')); if (!busy && !reduce) { ty = (px / vw - .5) * 37.4; tx = (py / vh - .5) * -33; } }); root.addEventListener('mouseleave', () => { cur.classList.remove('on'); tx = ty = 0; });
  /* services, course, scenes */
  const press = (box, list, on, pick) => { box.innerHTML = list.map((t, i) => '<button type="button" aria-pressed="' + (i === on) + '">' + t + '</button>').join(''); const bs = $$('button', box); bs.forEach((b, i) => b.addEventListener('click', () => { bs.forEach((x, j) => x.setAttribute('aria-pressed', i === j)); pick(i); })); };
  let lv = 1, cp = 0; const detail = () => { const c = D.competencies[cp]; $('#detail').innerHTML = '<p class="q">' + c[1] + '</p><dl><div><dt>What strong looks like</dt><dd>' + c[2] + '</dd></div><div><dt>' + D.levels[lv] + '</dt><dd>' + c[3][lv] + '</dd></div><div><dt>How we develop it</dt><dd>' + c[4].replace('interactive game', 'simulation') + '</dd></div></dl>'; };
  press($('#levels'), D.levels, 1, (i) => { lv = i; detail(); }); press($('#comp'), D.competencies.map((c) => c[0]), 0, (i) => { cp = i; detail(); if (innerWidth <= 1000) $('#detail').scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); }); detail();
  const lens = [2, 3, 4, 5], course = (n) => { const s = D.courses[n], L = { before: 'Material', game: 'Simulation', after: 'Application' }; let h = ''; for (let d = 0; d < n; d++) h += '<div class="c-day"><b>Day ' + (d + 1) + '</b><div>' + s.slice(d * 2, d * 2 + 2).map((k) => '<i class="' + k + '">' + (n > 3 && k !== 'game' ? '' : L[k]) + '</i>').join('') + '</div></div>'; $('#course').innerHTML = h; }; press($('#days'), lens.map((n) => n + ' days'), 1, (i) => course(lens[i])); course(3);
  let sc = 0, seen = false; const sv = D.scenes.map((s) => { const v = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'none', poster: 'img/p-' + s.video + '.jpg', src: 'media/' + s.video + '.mp4' }); $('.st-v').append(v); return v; });
  const scene = () => { sv.forEach((v, i) => { v.classList.toggle('on', i === sc); i === sc && seen && !reduce ? v.play().catch(() => {}) : v.pause(); }); const s = D.scenes[sc]; $('#st-name').textContent = s.name; $('#st-facts').innerHTML = s.facts.map((f) => '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>').join(''); }; press($('#scenes'), D.scenes.map((s) => s.name), 0, (i) => { sc = i; scene(); }); new IntersectionObserver((e) => { seen = e[0].isIntersecting; scene(); }).observe($('#stage'));
  /* start */
  size(); const h0 = location.hash.slice(1), w0 = worldOf(h0); show(Math.max(0, w0)); if (w0 >= 0) { requestAnimationFrame(() => toPart(h0)); addEventListener('load', () => toPart(h0), { once: true }); } requestAnimationFrame(frame);
  const go = () => { mask = 0; reveal(); anim((k) => mask = k, 1050); };
  if (!root.classList.contains('opening')) go();
  else {
    const m = $('.mark'), r = m.getBoundingClientRect(); root.style.setProperty('--cx', (innerWidth - m.offsetWidth) / 2 - m.offsetLeft + 'px'); root.style.setProperty('--cy', innerHeight / 2 - m.offsetTop - m.offsetHeight / 2 + 'px');
    const v = $('.opener video'); let fin = false; const t0 = performance.now(); const finish = () => { if (fin) return; fin = true; $('#pre-n').textContent = 100; root.classList.add('opened'); setTimeout(go, 350); setTimeout(() => $('.opener').remove(), 1200); };
    const start = () => { v.playbackRate = Math.max(.25, v.duration / 3); v.play().catch(finish); }; v.readyState ? start() : v.addEventListener('loadedmetadata', start, { once: true }); v.addEventListener('ended', finish); v.addEventListener('error', finish); setTimeout(finish, 6500);
    (function tick() { if (fin) return; const k = v.duration ? v.currentTime / v.duration : 0; $('#pre-n').textContent = Math.round(Math.max(k, 0) * 100); requestAnimationFrame(tick); })();
  }
})();
