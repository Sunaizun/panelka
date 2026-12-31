/* ---- actions and routes ---- */
const two = (v) => {
  const a = v.split('|');
  return [a[0], +a[1], +a[2]];
};
const DO = {
  theme: () => {
    st.theme = dark() ? 'light' : 'dark';
    keep();
    paint();
  },
  tab: (v) => {
    tab = v;
    shelf();
  },
  sh: (v) =>
    $('shelf').scrollBy({
      left: v * $('shelf').clientWidth * 0.8,
      behavior: still.matches ? 'instant' : 'smooth',
    }),
  goto: (v) => {
    st.f = { g: { [v]: 1 } };
    $('hs').value = '';
    keep();
    location.hash = 'catalog';
  },
  gen: (v) => {
    const g = (st.f.g = st.f.g || {});
    g[v] = ((g[v] || 0) + 1) % 3;
    keep();
    catalog();
  },
  view: (v) => {
    st.view = v;
    keep();
    catalog();
  },
  rate: (v) => {
    const [i, n] = two(v);
    st.rate[i] === n ? delete st.rate[i] : (st.rate[i] = n);
    keep();
    titlePage(get(i));
  },
  read: (v) => {
    const [i, n] = two(v),
      p = (st.prog[i] = prog({ id: i }) || { ch: n, p: 0, at: 0, done: [] });
    p.t = Date.now();
    if (p.done.includes(n)) {
      p.done = p.done.filter((x) => x !== n);
      if (p.ch === n) p.at = p.p = 0;
      if (!p.done.length && !p.at) delete st.prog[i];
    } else p.done.push(n);
    keep();
    R ? toc() : titlePage(get(i));
  },
  toc: () => {
    $('set').hidden = true;
    $('toc').hidden = !$('toc').hidden;
    $('tb').setAttribute('aria-expanded', !$('toc').hidden);
    toc();
  },
  book: () => {
    const h = here();
    st.marks = h ? st.marks.filter((m) => m !== h) : [{ id: R.s.id, ch: R.c.n, p: R.p }, ...st.marks];
    keep();
    $('bk').setAttribute('aria-pressed', !h);
    toc();
  },
  bm: (v) => {
    const [i, n, q] = two(v);
    goP = q;
    if (location.hash === `#r-${i}-${n}`) openR(get(i), n);
  },
  unbm: (v) => {
    const [i, n, q] = two(v);
    st.marks = st.marks.filter((m) => !(m.id === i && m.ch === n && m.p === q));
    keep();
    R ? (toc(), mark(R.i)) : library();
  },
  play: () => (play ? stop() : start()),
  speed: (v) => {
    st.speed = v;
    keep();
    settings();
    if (play) {
      stop();
      start();
    }
  },
  mood: (v) => {
    mood = v;
    lights();
  },
  kind: (v) => {
    st.f.kind = v;
    keep();
    catalog();
  },
  fm: (v) => {
    st.f.mood = v;
    keep();
    catalog();
  },
  stat: (v) => {
    st.f.stat = v;
    keep();
    catalog();
  },
  clear: () => {
    st.f = {};
    $('hs').value = '';
    keep();
    catalog();
  },
  rand: () => {
    const l = STORIES.filter((s) => mood === 'Any' || s.mood.includes(mood));
    location.hash = 't-' + l[(Math.random() * l.length) | 0].id;
  },
  pick: () => $('files').click(),
  save: (v) => {
    st.saved = st.saved.includes(v) ? st.saved.filter((x) => x !== v) : [v, ...st.saved];
    keep();
    titlePage(get(v));
  },
  prev: () => jump(R.i - 1, 1),
  next: () => jump(R.i + 1, 1),
  set: () => {
    $('toc').hidden = true;
    $('set').hidden = !$('set').hidden;
    $('sb').setAttribute('aria-expanded', !$('set').hidden);
  },
  mode: (v) => {
    stop();
    st.mode[R.s.id] = v;
    keep();
    draw();
  },
  dir: (v) => {
    st.dir[R.s.id] = v;
    keep();
    draw();
  },
  bg: (v) => {
    st.bg = v;
    keep();
    draw();
  },
  col: (v) => {
    st.col = v;
    keep();
    draw();
  },
  full: () => {
    (document.fullscreenElement ? document.exitFullscreen() : $('reader').requestFullscreen()).catch(() =>
      $('reader').classList.add('bare'),
    );
  },
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]');
  if (!b) return;
  const { a, v } = b.dataset;
  DO[a](v);
  if (v && !b.isConnected) document.querySelector(`[data-a="${a}"][data-v="${v}"]`)?.focus();
});
const sug = () => {
  const q = $('hs').value.trim().toLowerCase();
  if (!$('v-catalog').hidden) {
    $('sug').hidden = true;
    return catalog();
  }
  $('sug').hidden = !q;
  if (q) {
    const l = STORIES.filter(match(q)).slice(0, 5);
    $('sug').innerHTML =
      l
        .map(
          (s) =>
            `<a href="#t-${s.id}">${cover(s)}<span><b>${esc(s.title)}</b><small>${tr(s.format)}, ${s.genre.map((x) => esc(tr(x))).join(', ')}</small></span></a>`,
        )
        .join('') || `<p>${tr('No titles match. Try a genre, such as horror.')}</p>`;
  }
};
$('hs').addEventListener('input', sug);
$('hs').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') location.hash = 'catalog';
  if (e.key === 'Escape') $('sug').hidden = true;
});
document.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.seek')) $('sug').hidden = true;
});
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ q: $('hs').value }));
hot?.ready?.((d) => {
  if (d?.q && !$('hs').value) {
    $('hs').value = d.q;
    if (!$('v-catalog').hidden) catalog();
  }
});
$('sort').addEventListener('change', catalog);
$('lang').innerHTML = Object.entries(I18N)
  .map(([k, d]) => `<option value="${k}" ${k === lang() ? 'selected' : ''}>${d.name}</option>`)
  .join('');
$('lang').addEventListener('change', (e) => {
  st.lang = e.target.value;
  keep();
  translatePage();
  route();
});
if (!$('fs').requestFullscreen) $('fs').hidden = true;
const route = () => {
  const h = location.hash.slice(1),
    r = h.match(/^r-([a-z0-9]+)-(\d+)$/),
    t = h.match(/^t-([a-z0-9]+)$/);
  if (r && get(r[1])) return openR(get(r[1]), +r[2]);
  $('sug').hidden = true;
  if (R) {
    stop();
    R = null;
    $('reader').hidden = true;
    box.innerHTML = '';
    document.body.style.overflow = '';
    if (document.fullscreenElement) document.exitFullscreen();
  }
  const s = t && get(t[1]),
    k = h.match(/^c-([a-z0-9]+)$/),
    v = s ? 'title' : k ? 'collections' : ['catalog', 'library', 'collections'].includes(h) ? h : 'home';
  if (v !== 'catalog') $('hs').value = '';
  for (const m of ['home', 'catalog', 'collections', 'library', 'title']) $('v-' + m).hidden = m !== v;
  document
    .querySelectorAll('nav a')
    .forEach((a) =>
      a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'),
    );
  ({ home, catalog, library, collections: () => collections(k && k[1]), title: () => titlePage(s) })[v]();
  scrollTo(0, 0);
};
addEventListener('hashchange', route);
route();
