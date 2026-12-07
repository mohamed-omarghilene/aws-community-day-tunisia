// ---- Event settings: edit here ----
const EVENT_START = new Date('2026-12-15T08:30:00+01:00');
const REGISTER_URL = 'https://www.meetup.com/aws-user-group-tunisia/';

const root = document.documentElement;
root.classList.add('js');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || location.search.includes('still');
document.querySelectorAll('[data-register]').forEach(a => { a.href = REGISTER_URL; });

// ---- Skyline: draw the lines, then switch the lights on ----
const NS = 'http://www.w3.org/2000/svg';
const hotel = document.getElementById('hotel-lights');
if (hotel) {
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) {
    if ((r * 7 + c * 3) % 5 === 0) continue; // some rooms stay dark
    const w = document.createElementNS(NS, 'rect');
    w.setAttribute('class', 'w');
    w.setAttribute('x', 1064 + c * 26); w.setAttribute('y', 146 + r * 20);
    w.setAttribute('width', 14); w.setAttribute('height', 11);
    hotel.appendChild(w);
  }
}
document.querySelectorAll('.skyline .s').forEach((el, i) => {
  el.setAttribute('pathLength', '1');
  el.style.setProperty('--i', i);
});
document.querySelectorAll('.skyline .w').forEach((el, i) => {
  el.style.setProperty('--d', (2.2 + ((i * 37) % 23) / 9).toFixed(2) + 's');
  el.style.setProperty('--t', ((i * 53) % 40) / 10 + 's');
});

// ---- Cursor light ----
addEventListener('pointermove', e => {
  root.style.setProperty('--mx', e.clientX + 'px');
  root.style.setProperty('--my', e.clientY + 'px');
}, { passive: true });

// ---- Scroll reveals ----
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
}), { threshold: 0.2 });
document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

// ---- Countdown ----
const cd = document.getElementById('countdown');
const pad = n => String(n).padStart(2, '0');
function tick() {
  const left = EVENT_START - Date.now();
  if (left <= 0) {
    const over = Date.now() - EVENT_START > 10 * 3600 * 1000;
    cd.className = '';
    cd.innerHTML = `<p class="count-done">${over ? 'Vol. 3 is a wrap. Thank you for coming.' : 'Doors are open. Come in.'}</p>`;
    clearInterval(timer);
    return;
  }
  const s = Math.floor(left / 1000);
  document.getElementById('cd-d').textContent = pad(Math.floor(s / 86400));
  document.getElementById('cd-h').textContent = pad(Math.floor(s % 86400 / 3600));
  document.getElementById('cd-m').textContent = pad(Math.floor(s % 3600 / 60));
  document.getElementById('cd-s').textContent = pad(s % 60);
}
const timer = setInterval(tick, 1000);
tick();

// ---- Speakers and programme, filled from content.js ----
(function content() {
  const demo = location.search.includes('demo');
  let speakers = typeof SPEAKERS !== 'undefined' ? SPEAKERS : [];
  let program = typeof PROGRAM !== 'undefined' ? PROGRAM : [];
  if (demo && !speakers.length) speakers = ['Amira', 'Youssef', 'Salma', 'Mehdi', 'Ines', 'Karim'].map((n, i) => (
    { name: n + ' Sample', role: 'Sample role, Company', talk: 'Sample talk title number ' + (i + 1) }));
  if (demo && !program.length) program = [
    { time: '09:00', title: 'Doors open and coffee', type: 'Break' },
    { time: '09:30', title: 'Sample opening keynote', speaker: 'Amira Sample', room: 'Main hall', type: 'Keynote' },
    { time: '10:15', title: 'Sample talk with a longer title to check wrapping on phones', speaker: 'Youssef Sample', room: 'Room 2', type: 'Talk' },
    { time: '11:00', title: 'Sample hands-on workshop', speaker: 'Salma Sample', room: 'Lab', type: 'Workshop' },
    { time: '12:30', title: 'Lunch', type: 'Break' }
  ];
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  const sec = document.getElementById('speakers');
  const hive = sec && sec.querySelector('.hive');
  if (hive && speakers.length) {
    const list = el('ul', 'lineup');
    speakers.forEach((sp, i) => {
      const li = el('li', 'sp');
      const first = sp.name.split(/\s+/)[0];
      const initials = sp.name.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
      const top = el('div', 'sp-top');
      const face = el('span', 'sp-face', initials);
      if (sp.photo) {
        const img = el('img');
        img.src = sp.photo; img.alt = ''; img.loading = 'lazy';
        img.onerror = () => img.remove(); // falls back to initials
        face.appendChild(img);
      }
      top.append(el('i', 'sp-dot a'), el('i', 'sp-dot b'), face);
      const kind = sp.type || (sp.talk && sp.workshop ? 'Talk + Workshop' : sp.workshop ? 'Workshop' : sp.talk ? 'Talk' : '');
      if (kind) top.append(el('span', 'sp-kind', kind));
      li.append(top);
      const name = el(sp.link ? 'a' : 'b', 'sp-name', sp.name);
      if (sp.link) { name.href = sp.link; name.target = '_blank'; name.rel = 'noopener'; }
      li.append(name);
      if (sp.role) li.append(el('span', 'sp-role', sp.role));
      [['On stage with', sp.talk], ['Workshop', sp.workshop]].forEach(([label, title]) => {
        if (!title) return;
        const t = el('div', 'sp-talk'); t.append(el('small', '', label), el('span', '', title)); li.append(t);
      });
      if (sp.bio) {
        const id = 'sp-bio-' + i;
        const more = el('button', 'sp-more', 'About ' + first); more.type = 'button';
        more.setAttribute('aria-expanded', 'false'); more.setAttribute('aria-controls', id);
        const bio = el('div', 'sp-bio'); bio.id = id;
        const close = el('button', 'sp-close', 'Close'); close.type = 'button';
        bio.append(el('b', '', sp.name), el('p', '', sp.bio), close);
        const set = on => { li.classList.toggle('open', on); more.setAttribute('aria-expanded', on); bio.inert = !on; };
        set(false);
        more.addEventListener('click', () => { set(true); close.focus({ preventScroll: true }); });
        close.addEventListener('click', () => { set(false); more.focus({ preventScroll: true }); });
        li.addEventListener('mouseleave', () => set(false));
        li.addEventListener('keydown', e => { if (e.key === 'Escape' && li.classList.contains('open')) { set(false); more.focus({ preventScroll: true }); } });
        li.append(more, bio);
      }
      li.addEventListener('pointermove', e => {
        const r = li.getBoundingClientRect();
        li.style.setProperty('--mx', (e.clientX - r.left) + 'px'); li.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }, { passive: true });
      list.appendChild(li);
    });
    hive.replaceWith(list);
    sec.classList.add('has-lineup');
    const intro = sec.querySelector('.speakers-head p');
    if (intro) intro.textContent = 'The people taking the stage on 15 December.';
  }

  const day = document.getElementById('day');
  if (day && program.length) {
    const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
    const marks = [...new Set(program.flatMap(it => [it.time, it.end].filter(Boolean)))].sort((x, y) => mins(x) - mins(y));
    const rooms = [...new Set(program.map(it => it.room).filter(Boolean))];
    const pauses = new Set(program.filter(it => !it.room).map(it => it.time));
    const list = el('ol', 'agenda');
    const ticks = [], slots = [];
    marks.slice(0, -1).forEach((m, i) => {
      if (pauses.has(m)) return;
      const t = el('li', 'tick', m);
      t.setAttribute('aria-hidden', 'true');
      t.style.setProperty('--r', i + 1);
      ticks.push(t); list.appendChild(t);
    });
    program.forEach(it => {
      const li = el('li', it.room ? 'slot ' + (rooms.indexOf(it.room) ? 'right' : 'left') : 'pause');
      const from = marks.indexOf(it.time) + 1;
      li.style.setProperty('--r', from + ' / ' + (it.end ? marks.indexOf(it.end) + 1 : from + 1));
      if (it.type) li.dataset.type = it.type.toLowerCase();
      const when = el('time', '', it.time);
      if (it.end) when.append(el('span', '', ' to ' + it.end));
      if (it.room) {
        const meta = el('div', 'slot-meta');
        if (it.type) meta.append(el('span', 'tag', it.type));
        meta.append(when, el('span', 'room', it.room));
        li.append(meta, el('h3', '', it.title));
        if (it.speaker) {
          const sp = speakers.find(s => s.name === it.speaker);
          const who = el('p', 'who');
          const face = el('span', 'face', it.speaker.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase());
          if (sp && sp.photo) {
            const img = el('img');
            img.src = sp.photo; img.alt = ''; img.loading = 'lazy';
            img.onerror = () => img.remove();
            face.appendChild(img);
          }
          who.append(face, el('span', '', it.speaker));
          li.append(who);
        }
        li.addEventListener('pointermove', e => {
          const r = li.getBoundingClientRect();
          li.style.setProperty('--cx', (e.clientX - r.left) + 'px'); li.style.setProperty('--cy', (e.clientY - r.top) + 'px');
        }, { passive: true });
      } else {
        li.append(when, el('h3', '', it.title));
      }
      slots.push([li, it]);
      list.appendChild(li);
    });
    const sun = el('li', 'sun'); sun.setAttribute('aria-hidden', 'true');
    list.appendChild(sun);

    const head = el('div', 'agenda-rooms');
    head.setAttribute('aria-hidden', 'true');
    rooms.slice(0, 2).forEach(r => head.append(el('b', '', r)));
    const note = day.querySelector('.note');
    const title = el('h3', 'agenda-title', 'The schedule, hour by hour');
    (note || day.lastElementChild).after(title, head, list);
    if (note) note.remove();

    // The sun travels down the spine as you scroll and lights what it passes.
    let queued = false;
    const travel = () => {
      queued = false;
      const r = list.getBoundingClientRect();
      const p = Math.max(0, Math.min(r.height, innerHeight * .68 - r.top));
      list.style.setProperty('--p', p + 'px');
      [...ticks, ...slots.map(s => s[0])].forEach(n => n.classList.toggle('lit', n.offsetTop <= p));
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(travel); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    travel();

    // On the day itself, mark what is on stage right now (Tunis time, UTC+1).
    const dayStart = EVENT_START - ((EVENT_START.getUTCHours() + 1) * 60 + EVENT_START.getUTCMinutes()) * 60000;
    const live = () => {
      const now = (Date.now() - dayStart) / 60000;
      slots.forEach(([li, it]) => li.classList.toggle('now', !!it.end && now >= mins(it.time) && now < mins(it.end)));
    };
    live(); setInterval(live, 30000);
  }
})();

// ---- Hero lights: particles that assemble into shapes ----
(function lights() {
  const cv = document.getElementById('sky');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const caption = document.getElementById('shape-name');
  const FONT = '"Hanken Grotesk", Arial, sans-serif';
  const COLORS = ['#ffffff', '#ffffff', '#c9a8ff', '#a166ff', '#a166ff', '#ff9900'];
  let W = 0, H = 0, box = null, parts = [], shapeIdx = 0, running = true, raf = 0;
  const mouse = { x: -9999, y: -9999 };

  const hexPath = (c, S, r) => {
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 3 * i - Math.PI / 2;
      c[i ? 'lineTo' : 'moveTo'](S / 2 + Math.cos(a) * r, S / 2 + Math.sin(a) * r);
    }
    c.closePath();
  };
  const SHAPES = [
    { name: 'Volume three', draw(c, S) {
      c.font = `800 ${S * 1.12}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('3', S / 2, S * 0.54);
    } },
    { name: 'Tunisia', draw(c, S) {
      c.beginPath(); c.arc(S * .44, S * .5, S * .4, 0, 7); c.fill();
      c.globalCompositeOperation = 'destination-out';
      c.beginPath(); c.arc(S * .55, S * .5, S * .32, 0, 7); c.fill();
      c.globalCompositeOperation = 'source-over';
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = Math.PI + i * Math.PI / 5, r = S * (i % 2 ? .075 : .19);
        c[i ? 'lineTo' : 'moveTo'](S * .62 + Math.cos(a) * r, S * .5 + Math.sin(a) * r);
      }
      c.closePath(); c.fill();
    } },
    { name: 'The cloud, of course', draw(c, S) {
      c.beginPath();
      c.arc(S * .3, S * .58, S * .17, 0, 7); c.arc(S * .5, S * .44, S * .24, 0, 7); c.arc(S * .72, S * .56, S * .19, 0, 7);
      c.fill(); c.fillRect(S * .3, S * .56, S * .42, S * .19);
    } },
    { name: 'Jasmine, as in Yasmine Hammamet', draw(c, S) {
      for (let i = 0; i < 5; i++) {
        c.save(); c.translate(S / 2, S / 2); c.rotate(i * Math.PI * 2 / 5);
        c.beginPath(); c.ellipse(0, -S * .25, S * .13, S * .22, 0, 0, 7); c.fill(); c.restore();
      }
      c.globalCompositeOperation = 'destination-out';
      c.beginPath(); c.arc(S / 2, S / 2, S * .05, 0, 7); c.fill();
      c.globalCompositeOperation = 'source-over';
    } },
    { name: 'A user group badge', draw(c, S) {
      hexPath(c, S, S * .48); c.fill();
      c.globalCompositeOperation = 'destination-out'; hexPath(c, S, S * .4); c.fill();
      c.globalCompositeOperation = 'source-over';
      c.font = `800 ${S * .34}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('TN', S / 2, S * .52);
    } },
    { name: '15 December', draw(c, S) {
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `800 ${S * .62}px ${FONT}`; c.fillText('15', S / 2, S * .36);
      c.font = `800 ${S * .32}px ${FONT}`; c.fillText('DEC', S / 2, S * .8);
    } }
  ];

  function sample(shape, n) {
    const S = Math.max(120, Math.round(box.s));
    const off = document.createElement('canvas'); off.width = off.height = S;
    const c = off.getContext('2d', { willReadFrequently: true });
    c.fillStyle = '#fff'; shape.draw(c, S);
    const data = c.getImageData(0, 0, S, S).data, pts = [];
    for (let y = 0; y < S; y += 3) for (let x = 0; x < S; x += 3)
      if (data[(y * S + x) * 4 + 3] > 128) pts.push([x, y]);
    return Array.from({ length: n }, () => {
      const p = pts[Math.random() * pts.length | 0] || [S / 2, S / 2];
      return [box.x - S / 2 + p[0] + Math.random() * 3, box.y - S / 2 + p[1] + Math.random() * 3];
    });
  }

  function setShape(i, burst) {
    shapeIdx = i % SHAPES.length;
    const formed = parts.filter(p => !p.free);
    sample(SHAPES[shapeIdx], formed.length).forEach((t, k) => {
      const p = formed[k]; p.tx = t[0]; p.ty = t[1];
      if (burst) { p.vx += (Math.random() - .5) * 26; p.vy += (Math.random() - .5) * 26; }
    });
    if (caption) caption.textContent = SHAPES[shapeIdx].name;
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const wide = W > 860;
    box = wide
      ? { x: W * .74, y: H * .4, s: Math.min(W * .42, H * .58) }
      : { x: W * .5, y: H * .25, s: Math.min(W * .78, H * .34) };
    const n = wide ? 2600 : 1300;
    if (parts.length !== n) {
      parts = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, tx: 0, ty: 0,
        free: i % 9 === 0, plus: i % 13 === 0,
        size: Math.random() * 1.6 + .8, c: COLORS[Math.random() * COLORS.length | 0], ph: Math.random() * 6.28
      }));
    }
    setShape(shapeIdx, false);
    if (calm) frame();
  }

  function frame(t = 0) {
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of parts) {
      if (p.free) {
        p.x += Math.cos(p.ph) * .12; p.y += Math.sin(p.ph) * .12;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.globalAlpha = .35 + .35 * Math.sin(t / 700 + p.ph);
      } else {
        if (calm) { p.x = p.tx; p.y = p.ty; }
        else {
          p.vx += (p.tx - p.x) * .014; p.vy += (p.ty - p.y) * .014;
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 14400) { const d = Math.sqrt(d2) || 1, f = (1 - d / 120) * 2.4; p.vx += dx / d * f; p.vy += dy / d * f; }
          p.vx *= .88; p.vy *= .88; p.x += p.vx; p.y += p.vy;
        }
        ctx.globalAlpha = .9;
      }
      ctx.fillStyle = p.c;
      if (p.plus) { const k = p.size * 2.6; ctx.fillRect(p.x - k, p.y - .5, k * 2, 1); ctx.fillRect(p.x - .5, p.y - k, 1, k * 2); }
      else ctx.fillRect(p.x, p.y, p.size, p.size);
    }
    ctx.globalAlpha = 1;
    if (!calm && running) raf = requestAnimationFrame(frame);
  }

  const rect = () => cv.getBoundingClientRect();
  addEventListener('pointermove', e => { const r = rect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
  cv.parentElement.addEventListener('click', e => { if (!e.target.closest('a')) setShape(shapeIdx + 1, true); });
  new IntersectionObserver(([en]) => {
    const was = running; running = en.isIntersecting && !document.hidden;
    if (running && !was && !calm) raf = requestAnimationFrame(frame);
  }).observe(cv);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { running = false; cancelAnimationFrame(raf); }
    else if (!calm && !running) { running = true; raf = requestAnimationFrame(frame); }
  });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });

  (document.fonts ? document.fonts.load(`800 100px ${FONT}`) : Promise.resolve()).finally(() => {
    resize();
    if (!calm) {
      raf = requestAnimationFrame(frame);
      setInterval(() => { if (running) setShape(shapeIdx + 1, true); }, 5200);
    }
  });
})();
