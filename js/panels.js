const art = (s, scene, cast, W, seed) => {
  const r = rnd(seed),
    n = cast.length / 2;
  let g = '';
  for (let i = 0; i < n; i++) {
    let l = cast[i * 2];
    const far = l >= 'a',
      c = s.cast[l.toUpperCase()],
      e = cast[i * 2 + 1];
    let x = n < 2 ? 0.5 : i ? 0.73 : 0.27;
    if (s.rtl) x = 1 - x;
    const k = far ? Math.min(0.58, W / n / 300) : Math.min(n < 2 ? 1.02 : 0.84, W / n / 178);
    g += `<g transform="translate(${W * x} ${far ? 288 - 70 * k : 300}) scale(${k})">${who(c, e, far)}</g>`;
  }
  return `<svg viewBox="0 0 ${W} 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SC[scene](W, s.pal, r)}${s.rtl && W !== 200 && scene !== 'speed' && !seed.startsWith('w') ? `<path fill="url(#dots)" opacity=".1" d="M0 0H${W}V300H0z"/>` : ''}${g}</svg>`;
};
const panel = (s, p, asp, key, solo = '') => {
  const [sc, cast, text] = p.split('|');
  let first = '';
  const t = text
    .split(' / ')
    .map((x) => {
      const k = x[0],
        v = esc(x.slice(2).trim());
      if (k === '*') return `<p class="cp ${s.rtl ? 'R' : 'L'}">${v}</p>`;
      if (k === '#') return `<p class="sf ${s.rtl ? 'L' : 'R'}">${v}</p>`;
      const i = cast.toUpperCase().indexOf(k) / 2;
      return `<p class="sp ${i > 0 !== !!s.rtl ? 'R' : 'L'}">${v}</p>`;
    })
    .join('');
  return `<div dir="ltr" class="pn ${s.rtl ? 'mono ' : ''}${solo ? 'solo' : ''}" style="${solo}">${art(s, sc, cast, Math.round(300 * asp), key)}<div class="tx">${t}</div></div>`;
};
const cover = (s) =>
  `<span class="cov">${s.cover ? `<img src="${esc(s.cover)}" alt="">` : art(s, s.scene, 'A' + (s.id === 'steppe' || s.id === 'umbrella' ? '+' : '.'), 200, s.id) + `<strong>${esc(s.title)}</strong>`}</span>`;
