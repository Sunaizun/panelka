/* ---- reader ---- */
const box = $('strip'),
  still = matchMedia('(prefers-reduced-motion:reduce)');
const ROWS = [
  [1, 2, 1],
  [2, 1, 1],
  [1, 1, 2],
];
const build = () => {
  const { s, c, mode } = R;
  R.items = [];
  const add = (p, h) => R.items.push({ p, h });
  if (c.pages)
    return c.pages.forEach((u, i) =>
      add(i, `<img src="${esc(u)}" alt="${tr('page {n}', { n: i + 1 })}" ${i > 2 ? 'loading="lazy"' : ''}>`),
    );
  const P = c.panels,
    key = (i) => s.id + c.n + '-' + i,
    wide = box.clientWidth > box.clientHeight;
  if (mode === 'panel' || (mode === 'scroll' && s.tall))
    return P.forEach((p, i) => {
      const a = mode === 'panel' ? (wide ? 1.5 : 0.85) : [1.25, 1, 1.5][i % 3];
      add(
        i,
        panel(
          s,
          p,
          a,
          key(i),
          mode === 'panel'
            ? `width:min(var(--w),calc(var(--h)*${a}));aspect-ratio:${a}`
            : `aspect-ratio:${a}`,
        ),
      );
    });
  for (let i = 0, k = 0; i < P.length; k++) {
    let h = '',
      a = i;
    for (const n of ROWS[k % 3]) {
      if (i >= P.length) break;
      h += `<div class="pr">${P.slice(i, i + n)
        .map((p, j) => panel(s, p, 2 / n, key(i + j)))
        .join('')}</div>`;
      i += n;
    }
    add(a, `<div class="pg" dir="${s.rtl ? 'rtl' : 'ltr'}">${h}</div>`);
  }
};
const total = () => (R.c.pages ? R.c.pages.length : R.c.panels.length);
const size = () => {
  box.style.setProperty('--w', box.clientWidth + 'px');
  box.style.setProperty('--h', box.clientHeight + 'px');
};
const jump = (i, smooth) => {
  i = Math.max(0, Math.min(R.items.length, i));
  const e = box.children[i];
  if (!e) return;
  const b = smooth && !still.matches ? 'smooth' : 'instant';
  if (R.mode === 'scroll') box.scrollTo({ top: i ? e.offsetTop - 8 : 0, behavior: b });
  else box.scrollTo({ left: (R.dir === 'rtl' ? -1 : 1) * i * box.clientWidth, behavior: b });
  if (!smooth) mark(i);
};
const mark = (i) => {
  R.i = i;
  const n = R.items.length,
    end = i >= n;
  $('seek').value = i;
  $('pos').textContent = end ? tr('End') : `${i + 1} / ${n}`;
  $('pv').disabled = !i;
  $('nx').disabled = end;
  const hit = !end && here();
  $('bk').setAttribute('aria-pressed', !!hit);
  $('bk').disabled = end;
  if (end) stop();
  if (!end) R.p = R.items[i].p;
  if (R.s === own) return;
  const old = st.prog[R.s.id] || { done: [] },
    done = new Set(old.done);
  if (end) done.add(R.c.n);
  st.prog[R.s.id] = {
    ch: R.c.n,
    p: end ? 0 : R.p,
    at: end ? 1 : R.p / total(),
    done: [...done],
    t: Date.now(),
  };
  keep();
};
const draw = () => {
  const { s, c } = R;
  R.mode =
    st.mode[s.id] ||
    (s.tall || (c.pages && s.tall) ? 'scroll' : innerWidth < 600 && !c.pages ? 'panel' : 'page');
  if (c.pages && R.mode === 'panel') R.mode = 'page';
  R.dir = st.dir[s.id] || (s.rtl ? 'rtl' : 'ltr');
  size();
  build();
  R.land = box.clientWidth > box.clientHeight;
  const n = s.chapters.find((x) => x.n === c.n + 1);
  box.className = R.mode + (s.tall && R.mode === 'scroll' && !c.pages ? ' tall' : '');
  box.dir = R.mode === 'scroll' ? 'ltr' : R.dir;
  box.style.setProperty('--col', { Narrow: '560px', Medium: '760px', Wide: '1100px' }[st.col]);
  $('reader').style.setProperty('--rb', { Dark: '#15102b', Grey: '#6d6880', White: '#fff' }[st.bg]);
  $('reader').style.setProperty('--ri', st.bg === 'White' ? '#221a45' : '#fff');
  box.innerHTML =
    R.items.map((x) => `<div dir="ltr">${x.h}</div>`).join('') +
    `<div class="end" dir="ltr"><div><h2>${tr('End of chapter {n}', { n: c.n })}</h2>${n ? `<a class="b f" href="#r-${s.id}-${n.n}">${tr('Read chapter {n}', { n: n.n })}</a>` : `<p>${tr('That is the last chapter for now.')}</p><a class="b f" href="#catalog">${tr('Find another story')}</a>`}<a class="b" href="#${s === own ? 'home' : 't-' + s.id}">${s === own ? tr('Close') : tr('All chapters')}</a></div></div>`;
  $('seek').max = R.items.length;
  let i = 0;
  R.items.forEach((x, j) => {
    if (x.p <= R.p) i = j;
  });
  jump(i);
  settings();
};
const settings = () => {
  const g = (t, n, l, on) =>
    `<div><p>${tr(t)}</p><div class="row">${l.map(([v, x]) => `<button class="c" data-a="${n}" data-v="${v}" aria-pressed="${v === on}">${tr(x)}</button>`).join('')}</div></div>`;
  $('set').innerHTML =
    g(
      'Show',
      'mode',
      [['scroll', 'Scroll'], ['page', 'Page'], ...(R.c.pages ? [] : [['panel', 'One panel']])],
      R.mode,
    ) +
    (R.mode === 'scroll'
      ? g(
          'Width',
          'col',
          ['Narrow', 'Medium', 'Wide'].map((x) => [x, x]),
          st.col,
        )
      : g(
          'Turn pages',
          'dir',
          [
            ['ltr', 'Left to right'],
            ['rtl', 'Right to left'],
          ],
          R.dir,
        )) +
    g(
      'Background',
      'bg',
      ['Dark', 'Grey', 'White'].map((x) => [x, x]),
      st.bg,
    ) +
    g(
      'Auto-play speed',
      'speed',
      ['Slow', 'Normal', 'Fast'].map((x) => [x, x]),
      st.speed,
    ) +
    `<span style="font-size:14px">${tr('Tap the middle of the screen to hide the bars. Arrow keys turn pages.')}</span>`;
};
const openR = (s, n) => {
  const c = s.chapters.find((x) => x.n === n) || s.chapters[0],
    p = prog(s);
  R = { s, c, p: goP ?? (p && p.ch === c.n && !p.done.includes(c.n) ? p.p || 0 : 0), i: 0 };
  goP = null;
  $('reader').hidden = false;
  $('reader').classList.remove('bare');
  document.body.style.overflow = 'hidden';
  $('rt').textContent = s.title;
  $('rback').href = s === own ? '#home' : '#t-' + s.id;
  $('bk').hidden = s === own;
  $('toc').hidden = true;
  stop();
  $('set').hidden = true;
  draw();
  box.focus({ preventScroll: true });
};
